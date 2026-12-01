#!/usr/bin/env python3
"""
Audio-First Sync Pipeline helper:
Measures exact voiceover duration and generates word-level timestamps saved to src/data/timeline.json.

Priority order:
1. If `faster_whisper` is installed locally, runs true word-level forced transcription.
2. Otherwise, detects RMS speech intervals from WAV/PCM audio (converting MP3 via ffmpeg if needed)
   and aligns them cleanly against --script (or a text file via --script-file).

Usage:
    python scripts/analyze_audio.py --audio public/audio/WW2.wav --script-file script.txt --fps 30
"""
import argparse
import json
import math
import os
import re
import struct
import subprocess
import tempfile
import wave


def get_audio_duration(path: str) -> float:
    try:
        out = subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                path,
            ],
            stderr=subprocess.DEVNULL,
        )
        return float(out.decode().strip())
    except Exception:
        with wave.open(path, "rb") as w:
            return w.getnframes() / float(w.getframerate())


def try_faster_whisper(audio_path: str, fps: int):
    try:
        from faster_whisper import WhisperModel  # type: ignore
    except ImportError:
        return None

    model = WhisperModel("base", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(audio_path, word_timestamps=True)
    words = []
    scenes = []
    for idx, seg in enumerate(segments):
        s_start = round(seg.start, 3)
        s_end = round(seg.end, 3)
        scenes.append(
            {
                "id": f"scene-{idx + 1:02d}",
                "startSec": s_start,
                "endSec": s_end,
                "startFrame": round(s_start * fps),
                "endFrame": round(s_end * fps),
                "label": f"Beat {idx + 1:02d}",
                "spokenLine": seg.text.strip(),
            }
        )
        for w in seg.words or []:
            ws = round(w.start, 3)
            we = round(w.end, 3)
            words.append(
                {
                    "word": w.word.strip(),
                    "startSec": ws,
                    "endSec": we,
                    "startFrame": round(ws * fps),
                    "endFrame": round(we * fps),
                }
            )
    return scenes, words


def detect_energy_segments(audio_path: str) -> tuple[list[tuple[float, float]], float]:
    tmp_wav = None
    wav_path = audio_path
    if not audio_path.lower().endswith(".wav"):
        fd, tmp_wav = tempfile.mkstemp(suffix=".wav")
        os.close(fd)
        subprocess.check_call(
            ["ffmpeg", "-y", "-i", audio_path, "-ac", "1", "-ar", "24000", tmp_wav],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        wav_path = tmp_wav

    try:
        with wave.open(wav_path, "rb") as w:
            sr = w.getframerate()
            n = w.getnframes()
            ch = w.getnchannels()
            raw = w.readframes(n)
        samples = struct.unpack("<" + "h" * (len(raw) // 2), raw)
        if ch > 1:
            samples = samples[::ch]
        duration = n / float(sr)

        win = max(1, int(sr * 0.05))
        rms_list = []
        for i in range(0, len(samples), win):
            chunk = samples[i : i + win]
            if not chunk:
                break
            rms = math.sqrt(sum(s * s for s in chunk) / len(chunk))
            rms_list.append((i / float(sr), rms))

        max_rms = max((r for _, r in rms_list), default=1.0)
        thresh = max(320.0, max_rms * 0.04)

        in_speech = False
        start = 0.0
        last_voice = 0.0
        segments: list[tuple[float, float]] = []
        for t, r in rms_list:
            if r >= thresh:
                if not in_speech:
                    start = t
                    in_speech = True
                last_voice = t + 0.05
            else:
                if in_speech and (t - last_voice) >= 0.25:
                    segments.append((round(start, 3), round(last_voice, 3)))
                    in_speech = False
        if in_speech:
            segments.append((round(start, 3), round(min(duration, last_voice), 3)))
        return segments, duration
    finally:
        if tmp_wav and os.path.exists(tmp_wav):
            os.remove(tmp_wav)


def align_script_to_segments(
    script_text: str, segments: list[tuple[float, float]], duration: float, fps: int
):
    lines = [ln.strip() for ln in re.split(r"[\r\n]+", script_text) if ln.strip()]
    if not lines:
        lines = ["Voiceover Beat 01"]

    # Group energy segments proportionally across script lines if counts differ
    scenes = []
    words_out = []
    total_chars = max(1, sum(len(l) for l in lines))
    cursor = 0.0

    if len(segments) == len(lines):
        bounds = segments
    else:
        bounds = []
        for i, ln in enumerate(lines):
            span = duration * (len(ln) / total_chars)
            s = cursor
            e = duration if i == len(lines) - 1 else min(duration, cursor + span)
            bounds.append((round(s, 3), round(e, 3)))
            cursor = e

    for idx, (ln, (s, e)) in enumerate(zip(lines, bounds)):
        s_start = round(0.0 if idx == 0 else (bounds[idx - 1][1] + s) / 2, 3)
        s_end = round(duration if idx == len(lines) - 1 else (e + bounds[idx + 1][0]) / 2, 3)
        scenes.append(
            {
                "id": f"scene-{idx + 1:02d}",
                "startSec": s_start,
                "endSec": s_end,
                "startFrame": round(s_start * fps),
                "endFrame": round(s_end * fps) if idx < len(lines) - 1 else math.ceil(duration * fps),
                "label": f"Beat {idx + 1:02d}",
                "spokenLine": ln,
            }
        )
        words = ln.split()
        weights = [max(2, len(w.strip(".,?!:\"'"))) for w in words]
        total_w = max(1, sum(weights))
        cur = s
        for w, wt in zip(words, weights):
            wd = (e - s) * (wt / total_w)
            ws = round(cur, 3)
            we = round(cur + wd, 3)
            words_out.append(
                {
                    "word": w,
                    "startSec": ws,
                    "endSec": we,
                    "startFrame": round(ws * fps),
                    "endFrame": round(we * fps),
                }
            )
            cur += wd

    return scenes, words_out


def main() -> int:
    parser = argparse.ArgumentParser(description="Analyze VO duration & generate timeline.json")
    parser.add_argument("--audio", required=True, help="Path to voiceover file inside public/audio/")
    parser.add_argument("--script", default="", help="Inline voiceover script text")
    parser.add_argument("--script-file", default="", help="Path to .txt script file (1 sentence per line)")
    parser.add_argument("--fps", type=int, default=30, help="Composition FPS (default 30)")
    parser.add_argument("--out", default="src/data/timeline.json", help="Output timeline JSON path")
    args = parser.parse_args()

    duration = round(get_audio_duration(args.audio), 3)
    script_text = args.script
    if args.script_file and os.path.exists(args.script_file):
        with open(args.script_file, "r", encoding="utf-8") as f:
            script_text = f.read()

    whisper_res = try_faster_whisper(args.audio, args.fps)
    if whisper_res is not None:
        scenes, words = whisper_res
        method = "faster-whisper"
    else:
        segments, _ = detect_energy_segments(args.audio)
        scenes, words = align_script_to_segments(script_text, segments, duration, args.fps)
        method = "energy-peak-alignment"

    rel_audio = os.path.relpath(args.audio, "public").replace("\\", "/")
    timeline = {
        "audioFile": rel_audio,
        "fps": args.fps,
        "durationSeconds": duration,
        "totalFrames": math.ceil(duration * args.fps),
        "alignmentMethod": method,
        "scenes": scenes,
        "words": words,
    }
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(timeline, f, indent=2)

    print(
        f"Saved {args.out} ({method}): {duration}s, "
        f"{timeline['totalFrames']} frames, {len(scenes)} scenes, {len(words)} words"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
