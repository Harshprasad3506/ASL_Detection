"""
Script to generate ASL hand sign placeholder SVG images for A-Z, 0-9.
Each letter gets a styled card with letter display and a simple hand outline.
Run from project root: python scripts/generate_asl_assets.py
"""

import os

LETTERS = list('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
DIGITS = list('0123456789')
SPECIAL = ['DEL', 'SPACE', 'NOTHING']

COLORS = {
    'A': '#6366f1', 'B': '#8b5cf6', 'C': '#a78bfa', 'D': '#7c3aed',
    'E': '#4f46e5', 'F': '#3b82f6', 'G': '#0ea5e9', 'H': '#06b6d4',
    'I': '#14b8a6', 'J': '#10b981', 'K': '#22c55e', 'L': '#84cc16',
    'M': '#eab308', 'N': '#f59e0b', 'O': '#f97316', 'P': '#ef4444',
    'Q': '#ec4899', 'R': '#d946ef', 'S': '#a855f7', 'T': '#8b5cf6',
    'U': '#6366f1', 'V': '#3b82f6', 'W': '#0ea5e9', 'X': '#14b8a6',
    'Y': '#10b981', 'Z': '#22c55e',
}

def make_svg(letter: str, color: str = '#6366f1') -> str:
    """Generate a visually appealing ASL sign card SVG."""
    dark_color = color
    light_color = color + '33'  # transparent variant

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1e293b;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="letter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{dark_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{dark_color}aa;stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="200" height="200" fill="url(#bg)" rx="20"/>

  <!-- Border glow -->
  <rect width="196" height="196" x="2" y="2" fill="none" stroke="{dark_color}" stroke-width="1.5" rx="18" opacity="0.5"/>

  <!-- Glow circle behind letter -->
  <circle cx="100" cy="85" r="55" fill="{dark_color}" opacity="0.12"/>

  <!-- Main Letter -->
  <text x="100" y="110"
    font-family="'Segoe UI', 'Arial Black', sans-serif"
    font-size="90"
    font-weight="900"
    text-anchor="middle"
    dominant-baseline="middle"
    fill="url(#letter-grad)"
    filter="url(#glow)">{letter}</text>

  <!-- Bottom Label -->
  <rect x="30" y="150" width="140" height="30" rx="10" fill="{dark_color}" opacity="0.2"/>
  <text x="100" y="170"
    font-family="'Segoe UI', Arial, sans-serif"
    font-size="12"
    font-weight="600"
    text-anchor="middle"
    dominant-baseline="middle"
    fill="{dark_color}"
    letter-spacing="3">ASL · {letter}</text>
</svg>'''


def main():
    output_dir = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'public', 'asl')
    os.makedirs(output_dir, exist_ok=True)
    print(f"Generating ASL assets in: {os.path.abspath(output_dir)}")

    # A-Z
    for letter in LETTERS:
        color = COLORS.get(letter, '#6366f1')
        svg = make_svg(letter, color)
        path = os.path.join(output_dir, f'{letter}.svg')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(svg)
        print(f"  [OK] {letter}.svg")

    # 0-9
    digit_colors = ['#f97316', '#ef4444', '#ec4899', '#d946ef', '#a855f7',
                    '#6366f1', '#3b82f6', '#0ea5e9', '#14b8a6', '#10b981']
    for i, digit in enumerate(DIGITS):
        svg = make_svg(digit, digit_colors[i])
        path = os.path.join(output_dir, f'{digit}.svg')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(svg)
        print(f"  [OK] {digit}.svg")

    # Fallback / special
    fallback_svg = make_svg('?', '#475569')
    with open(os.path.join(output_dir, 'fallback.svg'), 'w', encoding='utf-8') as f:
        f.write(fallback_svg)
    print("  [OK] fallback.svg")

    del_svg = make_svg('DEL', '#ef4444')
    with open(os.path.join(output_dir, 'del.svg'), 'w', encoding='utf-8') as f:
        f.write(del_svg)
    print("  [OK] del.svg")

    space_svg = make_svg('SPC', '#3b82f6')
    with open(os.path.join(output_dir, 'space.svg'), 'w', encoding='utf-8') as f:
        f.write(space_svg)
    print("  [OK] space.svg")

    print(f"\n[OK] Done! Generated {len(LETTERS) + len(DIGITS) + 3} ASL assets.")


if __name__ == '__main__':
    main()
