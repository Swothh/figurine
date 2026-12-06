"""Generates the figurine logo SVGs into assets/logo/. Usage: python scripts/build-logo.py"""
import sys, os
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "logo")
NAVY, RED, CREAM = "#2b3446", "#c8323f", "#f3ede1"

HEAD = 'cx="56" cy="38" r="17"'
BODY = "M20,114 Q20,70 56,68 Q92,70 92,114Z"
HEAD2 = 'cx="67" cy="44" r="17"'
BODY2 = "M31,114 Q31,76 67,74 Q103,76 103,114Z"
NOTCH = "M47.5,68 L64.5,68 L56,93Z"

def mark(p, front, back, card=None):
    """Mark inner content (120x120). p = id prefix."""
    s = []
    s.append(f'<defs>')
    s.append(f'<mask id="{p}-f" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><rect width="120" height="120" fill="#fff"/><path d="{NOTCH}" fill="#000"/></mask>')
    s.append(f'<mask id="{p}-b" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><rect width="120" height="120" fill="#fff"/>'
             f'<g fill="#000" stroke="#000" stroke-width="7" stroke-linejoin="round"><circle {HEAD}/><path d="{BODY}"/></g>'
             f'<path d="{NOTCH}" fill="#fff"/></mask>')
    if card:
        s.append(f'<clipPath id="{p}-c"><rect width="120" height="120" rx="28"/></clipPath>')
    s.append('</defs>')
    g_open = f'<g clip-path="url(#{p}-c)">' if card else '<g>'
    s.append(g_open)
    if card:
        s.append(f'<rect width="120" height="120" fill="{card}"/>')
        # in the card the shapes run off the bottom edge
        s.append(f'<g mask="url(#{p}-b)" fill="{back}"><circle {HEAD2}/><path d="{BODY2.replace("114","130")}"/></g>')
        s.append(f'<g mask="url(#{p}-f)" fill="{front}"><circle {HEAD}/><path d="{BODY.replace("114","130")}"/></g>')
    else:
        s.append(f'<g mask="url(#{p}-b)" fill="{back}"><circle {HEAD2}/><path d="{BODY2}"/></g>')
        s.append(f'<g mask="url(#{p}-f)" fill="{front}"><circle {HEAD}/><path d="{BODY}"/></g>')
    s.append('</g>')
    return "\n  ".join(s)

# Hand-drawn monoline lowercase, baseline 86, x-height 58. Round caps, drawn as strokes.
WORD = [
    "M36,30 C31,20 16,21 16,38 L16,86",          # f stem
    "M5,58 L31,57",                               # f bar
    "M46,60 L46,86",                              # i
    "M84,63 C80,56 60,55 60,72 C60,89 82,89 84,72 L84,101 C84,118 61,119 57,106",  # g
    "M101,60 L101,75 C101,92 124,92 124,73 L124,60 L124,86",  # u
    "M141,86 L141,60 M141,73 C143,61 153,57 162,60",          # r
    "M175,60 L175,86",                            # i
    "M192,86 L192,60 M192,73 C194,59 217,55 217,72 L217,86",  # n
    "M235,74 L260,74 C261,57 235,55 233,73 C231,90 253,93 262,82",  # e
]
DOTS = [(46, 43), (175, 43)]

def word(color, dot, skew=True):
    t = ' transform="translate(14,0) skewX(-9)"' if skew else ""
    paths = "".join(f'<path d="{d}"/>' for d in WORD)
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="6.5"/>' for x, y in DOTS)
    return (f'<g{t}><g fill="none" stroke="{color}" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round">{paths}</g>'
            f'<g fill="{dot}">{dots}</g></g>')

def svg(vb, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">\n  {body}\n</svg>\n'

def write(name, text):
    open(os.path.join(out, name), "w", encoding="utf-8", newline="\n").write(text)

variants = {
    "": dict(front=CREAM, back=RED, card=NAVY),           # card
    "-transparent": dict(front=NAVY, back=RED),           # on light
    "-transparent-light": dict(front=CREAM, back=RED),    # on dark
}
for suf, v in variants.items():
    p = "fg" + (suf.replace("-", "") or "card")
    write(f"mark{suf}.svg", svg("0 0 120 120", mark(p, **v)))
    wc = CREAM if suf == "-transparent-light" else NAVY
    lock = (f'<svg width="120" height="120" viewBox="0 0 120 120">{mark(p + "l", **v)}</svg>'
            f'<g transform="translate(146,14)">{word(wc, RED)}</g>')
    write(f"logo{suf}.svg", svg("0 0 440 140", lock))
write("wordmark.svg", svg("0 0 290 125", word(NAVY, RED)))
write("wordmark-light.svg", svg("0 0 290 125", word(CREAM, RED)))
