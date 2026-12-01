#!/usr/bin/env python3
"""
Optional background removal helper using `rembg` to produce transparent PNG cutouts
for foreground parallax and newspaper pop-up animations.

Install first if needed:
    pip install rembg pillow onnxruntime

Usage:
    python scripts/remove_bg.py --input public/assets/photo.jpg --output public/assets/photo_cutout.png
"""
import argparse
import os
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description="Remove image background into transparent PNG cutout")
    parser.add_argument("--input", required=True, help="Source image path")
    parser.add_argument("--output", required=True, help="Destination PNG path")
    args = parser.parse_args()

    try:
        from PIL import Image  # type: ignore
        from rembg import remove  # type: ignore
    except ImportError:
        print(
            "Missing optional dependencies `rembg` and `pillow`.\n"
            "Install them with:\n"
            "    pip install rembg pillow onnxruntime",
            file=sys.stderr,
        )
        return 1

    if not os.path.exists(args.input):
        print(f"Input file not found: {args.input}", file=sys.stderr)
        return 1

    os.makedirs(os.path.dirname(args.output) or ".", exist_ok=True)
    with Image.open(args.input) as img:
        cutout = remove(img)
        cutout.save(args.output, format="PNG")

    print(f"Saved transparent cutout to {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
