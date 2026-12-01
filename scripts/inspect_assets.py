#!/usr/bin/env python3
"""
Inspect all visual assets in public/assets/ and audio files in public/audio/.
Reports dimensions, aspect ratio, color format / alpha transparency, and exact audio duration.
Usage:
    python scripts/inspect_assets.py
"""
import glob
import json
import os
import subprocess
import sys
import wave


def probe_media(path: str) -> dict | None:
    try:
        out = subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration,bit_rate:stream=codec_type,codec_name,width,height,pix_fmt,sample_rate,channels",
                "-of",
                "json",
                path,
            ],
            stderr=subprocess.DEVNULL,
        )
        return json.loads(out)
    except Exception:
        return None


def main() -> int:
    assets_dir = os.path.join("public", "assets")
    audio_dir = os.path.join("public", "audio")

    print("=== VISUAL ASSETS (public/assets/) ===")
    image_files = sorted(
        p
        for ext in ("*.png", "*.jpg", "*.jpeg", "*.webp", "*.svg")
        for p in glob.glob(os.path.join(assets_dir, ext))
    )
    if not image_files:
        print("  (none found)")
    for path in image_files:
        name = os.path.basename(path)
        if path.lower().endswith(".svg"):
            print(f"  - {name}: SVG vector")
            continue
        info = probe_media(path)
        if info and info.get("streams"):
            s = info["streams"][0]
            w = s.get("width", "?")
            h = s.get("height", "?")
            pix = s.get("pix_fmt", "?")
            has_alpha = "a" in str(pix) and pix not in ("gray", "yuvj420p", "yuv420p", "rgb24")
            ratio = round(w / h, 2) if isinstance(w, int) and isinstance(h, int) and h else "?"
            print(f"  - {name}: {w}x{h} (ratio {ratio}), pix_fmt={pix}, alpha={has_alpha}")
        else:
            print(f"  - {name}: (install ffprobe for dimensions)")

    print("\n=== AUDIO FILES (public/audio/) ===")
    audio_files = sorted(
        p
        for ext in ("*.wav", "*.mp3", "*.m4a", "*.ogg")
        for p in glob.glob(os.path.join(audio_dir, "**", ext), recursive=True)
    )
    if not audio_files:
        print("  (none found)")
    for path in audio_files:
        rel = os.path.relpath(path, audio_dir)
        info = probe_media(path)
        if info and info.get("format"):
            dur = float(info["format"].get("duration", 0))
            s = (info.get("streams") or [{}])[0]
            sr = s.get("sample_rate", "?")
            ch = s.get("channels", "?")
            print(f"  - {rel}: {dur:.3f}s ({round(dur * 30)} frames @ 30fps), sr={sr}, ch={ch}")
        elif path.lower().endswith(".wav"):
            with wave.open(path, "rb") as w:
                dur = w.getnframes() / float(w.getframerate())
                print(
                    f"  - {rel}: {dur:.3f}s ({round(dur * 30)} frames @ 30fps), "
                    f"sr={w.getframerate()}, ch={w.getnchannels()}"
                )
        else:
            print(f"  - {rel}: (install ffprobe for duration)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
