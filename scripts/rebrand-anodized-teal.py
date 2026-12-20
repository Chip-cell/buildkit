"""BuildKit website rebrand: Copper → Anodized Teal × Brushed Titanium.

Pure token/CSS change. No JS, data or layout edits. Keeps the site a single self-contained file
(gradients and the logo are inline data URIs, allowed by the existing CSP: img-src data:).
Usage: python3 rebrand.py /path/to/buildkit-repo
"""
import re
import sys
from pathlib import Path
from urllib.parse import quote

repo = Path(sys.argv[1])

ANODIZED = "linear-gradient(135deg,#092F32 0%,#155E63 35%,#519B9C 58%,#B8DEDB 76%,#347F83 100%)"
TITANIUM = "linear-gradient(135deg,#555C63 0%,#92999F 34%,#F5F6F7 62%,#DCE0E3 77%,#737C83 100%)"

CHIP_SVG = (
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs>"
    "<linearGradient id='a' x1='0' y1='0' x2='1' y2='1'>"
    "<stop offset='0' stop-color='#092F32'/><stop offset='.35' stop-color='#155E63'/>"
    "<stop offset='.58' stop-color='#519B9C'/><stop offset='.76' stop-color='#B8DEDB'/>"
    "<stop offset='1' stop-color='#347F83'/></linearGradient>"
    "<linearGradient id='t' x1='0' y1='0' x2='1' y2='1'>"
    "<stop offset='0' stop-color='#F5F6F7'/><stop offset='.6' stop-color='#DCE0E3'/><stop offset='1' stop-color='#92999F'/></linearGradient></defs>"
    "<rect width='64' height='64' rx='14' fill='url(#a)'/>"
    "<rect x='19' y='19' width='26' height='26' rx='4' fill='url(#t)' stroke='#092F32' stroke-opacity='.25'/>"
    "<g fill='#F5F6F4' stroke='#092F32' stroke-opacity='.2' stroke-width='.6'>"
    "<rect x='26' y='9' width='4' height='7' rx='1.5'/><rect x='34' y='9' width='4' height='7' rx='1.5'/>"
    "<rect x='26' y='48' width='4' height='7' rx='1.5'/><rect x='34' y='48' width='4' height='7' rx='1.5'/>"
    "<rect x='9' y='26' width='7' height='4' rx='1.5'/><rect x='9' y='34' width='7' height='4' rx='1.5'/>"
    "<rect x='48' y='26' width='7' height='4' rx='1.5'/><rect x='48' y='34' width='7' height='4' rx='1.5'/>"
    "</g></svg>"
)
CHIP_URI = "data:image/svg+xml," + quote(CHIP_SVG, safe="/:=;,'.-_ ").replace(" ", "%20")

LIGHT = {
    "--ink": "#111719", "--muted": "#555C63", "--teal": "#155E63", "--teal-dk": "#092F32", "--teal-soft": "#E9F3F2",
    "--panel": "#F5F6F4", "--surface-alt": "#F5F6F4", "--line": "#DCE0E3",
    "--teal-lt": "#E9F3F2", "--overlay": "rgba(17,23,25,.55)",
    "--shadow-sm": "rgba(17,23,25,.06)", "--shadow-md": "rgba(17,23,25,.14)",
    "--stretch-bg": "#F8FAF9", "--stepup-bg": "#F7FAFA", "--takeaway-border": "#B8DEDB",
    "--diagram-screen-border": "#30383C", "--diagram-base-top": "#ECEEEF", "--diagram-keyboard-bg": "#D5DADD",
    "--sv-teal-fill": "#B8DEDB", "--teal-ring": "rgba(21,94,99,.08)",
}
DARK = {
    "--ink": "#EEF1F2", "--muted": "#9BA3A8", "--teal": "#519B9C", "--teal-dk": "#B8DEDB", "--teal-soft": "#16292A",
    "--panel": "#1A2124", "--surface-alt": "#1A2124", "--line": "#2E383C",
    "--bg": "#111719", "--surface": "#172022", "--teal-lt": "#16292A", "--on-ink": "#111719",
    "--stretch-bg": "#151D1F", "--unverified-bg": "#171E20",
    "--stepup-bg": "#14201F", "--takeaway-border": "#2F5F61",
    "--diagram-screen-border": "#475055", "--diagram-base-top": "#252D31", "--diagram-keyboard-bg": "#2C3539",
    "--sv-t-fill": "#959DA2", "--sv-teal-fill": "#2F5F61", "--teal-ring": "rgba(81,155,156,.16)", "--callout-bg": "rgba(23,32,34,.92)",
}


def set_vars(block: str, values: dict) -> str:
    for k, v in values.items():
        block, n = re.subn(rf"({re.escape(k)}:)[^;]+;", rf"\g<1>{v};", block)
        if n == 0:
            raise SystemExit(f"token {k} not found")
    return block


def rebrand_index(path: Path):
    h = path.read_text(encoding="utf-8")
    before = h
    # 1. Rename the accent tokens so the code says what it is.
    h = re.sub(r"--copper(-dk|-lt|-soft|-ring)?\b", r"--teal\1", h)
    h = h.replace("--sv-cop-fill", "--sv-teal-fill")
    # 2. Light theme values (:root) + new brand tokens.
    m = re.search(r":root\{[\s\S]*?\n\}", h)
    root = set_vars(m.group(0), LIGHT)
    root = root.replace(
        "  --sys:",
        f"  /* Brand identity (Dec 2026): Anodized Teal × Brushed Titanium. Gradients are reserved for the\n"
        f"     logo chip, the hero accent line and the header hairline — never for body UI. */\n"
        f"  --anodized:{ANODIZED};\n  --titanium:{TITANIUM};\n  --porcelain:#F5F6F4; --carbon:#111719;\n  --sys:",
        1,
    )
    root = re.sub(
        r"/\* §92-95 accessibility audit:[\s\S]*?\*/",
        "/* §92-95 accessibility audit, re-run for the Dec 2026 rebrand: --teal #155E63 is 7.5:1 on white and\n"
        "     7.0:1 on --panel; --muted #555C63 is 6.9:1. White text on --teal is 7.5:1. */",
        root,
        count=1,
    )
    h = h.replace(m.group(0), root, 1)
    # 3. Dark theme values — both the explicit [data-theme] block and the system-preference block.
    for pat in [r'html\[data-theme="dark"\]\{[\s\S]*?\n\}', r'html:not\(\[data-theme="light"\]\):not\(\[data-theme="dark"\]\)\{[\s\S]*?\n  \}']:
        m = re.search(pat, h)
        h = h.replace(m.group(0), set_vars(m.group(0), DARK), 1)
    h = h.replace(
        "Not pure black: a deep warm charcoal, closer\n   to how the light theme is a warm off-white than to a neutral SaaS gray/black pair.",
        "Not pure black: carbon (#111719) with a faint teal\n   cast, the dark counterpart of the porcelain light theme. Accent text in dark mode is #519B9C (5.6:1).",
    )
    h = h.replace(
        "That is 5.8:1 in the\n   light theme but only 2.52:1 against the dark theme's lighter copper (#dd9257), i.e. a\n   fail.",
        "Hard-coded white fails\n   against the dark theme's lighter accent, so the text uses --on-ink instead.",
    )
    h = h.replace("light theme, giving 5.8:1 light and 6.9:1 dark", "light theme, giving 7.5:1 light and 5.6:1 dark")
    h = h.replace("/* Editorial hardware workspace: preserve BuildKit's copper identity. */", "/* Editorial hardware workspace: BuildKit's Anodized Teal × Brushed Titanium identity. */")
    # 4. Favicon + browser UI colour.
    h = re.sub(r'<link rel="icon" href="data:image/svg\+xml,[^"]+">', f'<link rel="icon" href="{CHIP_URI}">', h, count=1)
    h = h.replace('<meta name="theme-color" content="#ad5e1d">', '<meta name="theme-color" content="#155E63">')
    # 5. Restrained brand moments (CSS appended at the end of the stylesheet, so it wins on equal specificity).
    extra = f"""
/* ===== Brand moments — Anodized Teal × Brushed Titanium (Dec 2026) =====
   Three places only: the logo chip, a brushed-titanium hairline under the header, and the hero's
   accent line in anodized teal. Everything else stays flat, neutral and token-driven. */
.logo::before,.loading-wordmark::before{{content:"";display:inline-block;width:1.05em;height:1.05em;margin-right:.42em;vertical-align:-.17em;background:url("{CHIP_URI}") center/contain no-repeat}}
header.site::after{{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--titanium);opacity:.9;pointer-events:none}}
.hero h1 em{{background:linear-gradient(120deg,#092F32 0%,#155E63 45%,#347F83 100%);-webkit-background-clip:text;background-clip:text;color:transparent}}
html[data-theme="dark"] .hero h1 em{{background:linear-gradient(120deg,#519B9C 0%,#B8DEDB 55%,#519B9C 100%);-webkit-background-clip:text;background-clip:text}}
@media(prefers-color-scheme:dark){{html:not([data-theme="light"]):not([data-theme="dark"]) .hero h1 em{{background:linear-gradient(120deg,#519B9C 0%,#B8DEDB 55%,#519B9C 100%);-webkit-background-clip:text;background-clip:text}}}}
@media (forced-colors:active){{.hero h1 em{{color:CanvasText;background:none}}}}
"""
    h = h.replace("</style>", extra + "</style>", 1)
    assert "--copper" not in h and "#ad5e1d" not in h.lower(), "copper token left behind"
    path.write_text(h, encoding="utf-8")
    print(f"index.html: {len(before):,} -> {len(h):,} bytes")


def rebrand_404(path: Path):
    h = path.read_text(encoding="utf-8")
    h = h.replace("--copper", "--teal")
    h = h.replace("--teal:#ad5e1d", "--teal:#155E63").replace("--teal:#e08b3e", "--teal:#519B9C")
    h = h.replace("--ink:#1a1c20;--muted:#5d6269", "--ink:#111719;--muted:#555C63").replace("--line:#dcdcd6", "--line:#DCE0E3")
    h = h.replace("--ink:#e8e6e3;--muted:#a2a8b0", "--ink:#EEF1F2;--muted:#9BA3A8").replace("--bg:#16181c;--line:#2e3238", "--bg:#111719;--line:#2E383C")
    h = re.sub(r'<link rel="icon" href="data:image/svg\+xml,[^"]+">', f'<link rel="icon" href="{CHIP_URI}">', h, count=1)
    h = h.replace('content="#ad5e1d"', 'content="#155E63"')
    assert "copper" not in h.lower() and "ad5e1d" not in h.lower()
    path.write_text(h, encoding="utf-8")
    print("404.html updated")


def rebrand_audit(path: Path):
    h = path.read_text(encoding="utf-8")
    mapping = {"#151416": "#111719", "#211f22": "#1A2124", "#282126": "#1E272A", "#3c3530": "#334046", "#53463b": "#2E383C",
               "#62574e": "#5B666C", "#c7c0b7": "#A9B0B5", "#e2a36d": "#6FB3B3", "#f5f1e9": "#EEF1F2"}
    for a, b in mapping.items():
        h = re.sub(re.escape(a), b, h, flags=re.I)
    path.write_text(h, encoding="utf-8")
    print("audit.html updated")


rebrand_index(repo / "index.html")
rebrand_404(repo / "404.html")
rebrand_audit(repo / "audit.html")
