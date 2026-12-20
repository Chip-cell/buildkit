"""BuildKit website: Metallic brand system (Dec 2026), after Sam's "BuildKit Metallic Brand System" mockup.

Builds on scripts/rebrand-anodized-teal.py. CSS + small markup additions only; the site stays one
self-contained file (inline SVG data URIs, no fonts or requests), and no JavaScript changes:
the new "Explore builds" button uses the existing generic [data-tab] click binding.
Usage: python3 metallic.py /path/to/buildkit-repo
"""
import re
import sys
from pathlib import Path
from urllib.parse import quote

repo = Path(sys.argv[1])

# --- Layered-stack mark on an anodized tile (replaces the chip mark) -----------------------------
MARK_SVG = (
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs>"
    "<linearGradient id='a' x1='0' y1='0' x2='1' y2='1'>"
    "<stop offset='0' stop-color='#0A3336'/><stop offset='.42' stop-color='#155E63'/>"
    "<stop offset='.7' stop-color='#4F9A9A'/><stop offset='.84' stop-color='#9FD0CC'/>"
    "<stop offset='1' stop-color='#2C7578'/></linearGradient>"
    "<linearGradient id='t' x1='0' y1='0' x2='1' y2='1'>"
    "<stop offset='0' stop-color='#FFFFFF'/><stop offset='.55' stop-color='#E3E7EA'/><stop offset='1' stop-color='#AEB5BA'/></linearGradient></defs>"
    "<rect width='64' height='64' rx='14' fill='url(#a)'/>"
    "<rect x='.75' y='.75' width='62.5' height='62.5' rx='13.4' fill='none' stroke='#FFFFFF' stroke-opacity='.18' stroke-width='1.5'/>"
    "<g fill='none' stroke='url(#t)' stroke-width='3.6' stroke-linecap='round' stroke-linejoin='round'>"
    "<path d='M32 12.5 49.5 22 32 31.5 14.5 22Z' fill='#F5F6F4' fill-opacity='.14'/>"
    "<path d='M14.5 31 32 40.5 49.5 31'/><path d='M14.5 40 32 49.5 49.5 40'/></g></svg>"
)
MARK_URI = "data:image/svg+xml," + quote(MARK_SVG, safe="/:=;,'.-_ ").replace(" ", "%20")

# --- Chip line-art for the configurator panel ------------------------------------------------------
pins = []
for k in range(-4, 5):
    o = k * 15
    pins += [f"M{o} -86V-102", f"M{o} 86V102", f"M-86 {o}H-102", f"M86 {o}H102"]
CHIP = (
    '<svg class="config-band-chip" viewBox="-130 -130 260 260" aria-hidden="true" focusable="false">'
    '<defs><linearGradient id="bkBandDie" x1="0" y1="0" x2="1" y2="1">'
    '<stop offset="0" stop-color="#FFFFFF"/><stop offset=".42" stop-color="#DCE0E3"/>'
    '<stop offset=".6" stop-color="#92999F"/><stop offset="1" stop-color="#CDD2D6"/></linearGradient></defs>'
    '<g transform="rotate(-22) skewX(-10)" fill="none" stroke="#F0FAF9" stroke-opacity=".78" stroke-width="1.6" stroke-linecap="round">'
    '<rect x="-78" y="-78" width="156" height="156" rx="16"/>'
    '<rect x="-62" y="-62" width="124" height="124" rx="12" stroke-opacity=".6"/>'
    '<rect x="-46" y="-46" width="92" height="92" rx="9"/>'
    f'<path d="{" ".join(pins)}" stroke-opacity=".62"/>'
    '<rect x="-31" y="-31" width="62" height="62" rx="7" fill="url(#bkBandDie)" stroke="#FFFFFF" stroke-opacity=".9"/>'
    '<path d="M-22 -22 18 -26" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2.4"/>'
    "</g></svg>"
)

BAND = f"""
        <section class="config-band" aria-labelledby="configBandTitle">
          <div class="config-band-copy">
            <span class="config-band-kicker">01 / The BuildKit configurator</span>
            <h2 id="configBandTitle">Your next build.</h2>
            <p>More performance. Less guesswork.</p>
            <button type="button" class="config-band-btn" data-tab="build">Explore builds <span aria-hidden="true">↗</span></button>
          </div>
          {CHIP}
        </section>"""

DARK_VARS = "--hero-accent:#6FB8B3;--edge:#3D484D;--plate-a:#283033;--plate-b:#1A2124;--plate-lit:#323B3F;--plate-line:rgba(255,255,255,.035)"

CSS = f"""
/* ===== Metallic brand system (Dec 2026) =====
   From the "BuildKit Metallic Brand System" mockup: layered-stack mark, heavy tight display type,
   anodized brushed-teal primary actions, a titanium plate behind the hero and the anodized
   configurator panel. Teal stays the only accent; metal finishes are reserved for these places. */
:root{{--hero-accent:#155E63;--edge:#C3CACE;--plate-a:#EEF0F1;--plate-b:#E2E6E8;--plate-lit:#F7F8F9;--plate-line:rgba(17,23,25,.045);
  --brush-h:repeating-linear-gradient(0deg,rgba(255,255,255,.045) 0 1px,rgba(255,255,255,0) 1px 3px)}}
html[data-theme="dark"]{{{DARK_VARS}}}
@media(prefers-color-scheme:dark){{html:not([data-theme="light"]):not([data-theme="dark"]){{{DARK_VARS}}}}}

/* Wordmark: BuildKit. with a teal full stop, beside the layered mark */
.logo{{font-weight:800;font-size:23px;letter-spacing:-.05em;color:var(--ink);display:inline-flex;align-items:center}}
.logo span{{color:inherit}}
.logo::after{{content:".";color:var(--hero-accent)}}
.logo::before{{width:1.36em;height:1.36em;margin-right:.42em;vertical-align:middle;border-radius:.3em;box-shadow:0 4px 12px -5px rgba(9,47,50,.55)}}

/* Hero */
.wrap.hero{{padding-left:24px;padding-right:24px}}  /* an older .hero{{padding:…0…}} rule zeroed the side gutters between 421px and 1228px */
.hero>.eyebrow{{letter-spacing:.2em;font-size:12.5px;color:var(--ink);position:relative;z-index:2}}
.hero>.eyebrow::before{{width:9px;height:9px;border-radius:50%;background:var(--hero-accent)}}
.hero-intro{{position:relative;isolation:isolate;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr)}}
.hero-intro>div:first-child{{position:relative;z-index:1}}
.hero h1{{font-weight:800;font-size:clamp(44px,6vw,78px);line-height:.98;letter-spacing:-.058em;max-width:none;margin:22px 0 0}}
.hero h1 em{{display:block;font-size:.7em;line-height:1.08;letter-spacing:-.05em;margin-top:.22em;color:var(--hero-accent)}}
.hero .lead{{font-size:18px;line-height:1.6;max-width:560px;margin-top:22px}}
.hero-cta{{gap:14px;margin-top:32px;flex-wrap:wrap}}
.hero-cta .btn{{background:var(--brush-h),linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 46%,rgba(0,0,0,.2)),linear-gradient(115deg,#0B3A3E 0%,#155E63 52%,#2A7B7F 100%);
  color:#F5F6F4;border:1px solid rgba(184,222,219,.3);border-radius:6px;padding:17px 30px;font-size:16px;font-weight:700;letter-spacing:-.01em;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 12px 26px -12px rgba(9,47,50,.6);transition:filter .2s}}
.hero-cta .btn:hover{{filter:brightness(1.12)}}
.hero-secondary{{border:1px solid var(--edge);border-radius:6px;padding:16px 28px;font:700 16px var(--body);letter-spacing:-.01em;color:var(--ink);background:transparent;transition:border-color .2s,background-color .2s}}
.hero-secondary:hover{{border-color:var(--hero-accent);background:var(--teal-ring)}}

/* Brushed-titanium plate behind the hero (decorative; two facets meeting at a ridge) */
.hero-intro::before,.hero-intro::after{{content:"";position:absolute;z-index:-1;pointer-events:none;top:-48px;height:520px;right:0;width:min(44%,540px)}}
.hero-intro::before{{background:repeating-linear-gradient(108deg,var(--plate-line) 0 1px,transparent 1px 5px),linear-gradient(180deg,var(--plate-a),var(--plate-b));
  clip-path:polygon(34% 0,100% 0,100% 100%,0 100%);opacity:.95}}
.hero-intro::after{{background:repeating-linear-gradient(72deg,var(--plate-line) 0 1px,transparent 1px 5px),linear-gradient(200deg,var(--plate-lit),var(--plate-a) 70%);
  clip-path:polygon(66% 0,100% 0,100% 100%,40% 100%)}}

/* Anodized configurator panel */
.hero-intro>.decision-note{{grid-column:2;grid-row:1;position:relative;z-index:1}}
.config-band{{grid-column:1/-1;grid-row:2;position:relative;z-index:1;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:28px;
  padding:44px 48px;border-radius:14px;color:#F5F6F4;border:1px solid rgba(184,222,219,.22);
  background:var(--brush-h),radial-gradient(90% 150% at 88% 45%,rgba(184,222,219,.5),rgba(184,222,219,0) 58%),linear-gradient(102deg,#092D30 0%,#0F464A 36%,#1B676B 64%,#3F8E8D 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 26px 50px -30px rgba(9,47,50,.65)}}
.config-band-kicker{{font:600 12.5px var(--mono);letter-spacing:.22em;text-transform:uppercase;color:rgba(245,246,244,.86)}}
.config-band h2{{font:800 clamp(38px,4.6vw,60px)/1 var(--disp);letter-spacing:-.055em;margin:18px 0 12px;color:#FFFFFF}}
.config-band p{{font-size:18px;line-height:1.5;color:rgba(245,246,244,.88);margin:0 0 26px}}
.config-band-btn{{background:#F5F6F4;color:#0B3437;border:0;border-radius:4px;padding:15px 26px;font:700 16px var(--body);letter-spacing:-.01em;cursor:pointer;box-shadow:0 10px 22px -12px rgba(0,0,0,.6);transition:background-color .2s}}
.config-band-btn:hover{{background:#FFFFFF}}
.config-band-btn:focus-visible{{outline:2px solid #F5F6F4;outline-offset:3px}}
.config-band-chip{{width:clamp(150px,19vw,230px);height:auto;margin-right:8px}}

/* "Understand before you buy" card follows the same type */
.decision-note .field-label{{letter-spacing:.18em;color:var(--hero-accent)}}
.decision-note h2{{font-weight:800;letter-spacing:-.045em}}

@media(max-width:900px){{
  .hero-intro{{grid-template-columns:1fr}}
  .hero-intro>.decision-note{{grid-column:auto;grid-row:auto;order:2}}
  .config-band{{grid-row:auto;order:1}}
  .hero-intro::before,.hero-intro::after{{top:-36px;height:min(560px,100vw);width:min(46%,320px)}}
}}
@media(max-width:560px){{
  .hero h1{{font-size:clamp(40px,11.6vw,52px)}}
  .hero .lead{{font-size:16.5px}}
  .hero-cta{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}
  .hero-cta .btn,.hero-secondary{{justify-content:center;text-align:center;padding:15px 10px;font-size:15px}}
  .config-band{{grid-template-columns:1fr;padding:30px 24px 32px}}
  .config-band-chip{{position:absolute;right:-24px;bottom:-30px;width:150px;opacity:.55;margin:0}}
  .config-band-copy{{position:relative}}
  .decision-note h2{{font-size:30px}}
}}
@media(max-width:420px){{.wrap.hero{{padding-left:16px;padding-right:16px}}.hero>.eyebrow{{letter-spacing:.13em;font-size:11px}}}}
@media(max-width:350px){{.hero-cta{{grid-template-columns:1fr}}}}
@media(forced-colors:active){{.hero-intro::before,.hero-intro::after{{display:none}}.config-band{{background:Canvas;color:CanvasText;border-color:CanvasText}}}}
"""


def patch_index(path: Path):
    h = path.read_text(encoding="utf-8")
    n0 = len(h)
    # 1. New mark: logo pseudo-element + favicon (both were the anodized chip data URI).
    old_logo = re.search(r'(\.logo::before,\.loading-wordmark::before\{[^}]*background:url\(")(data:image/svg\+xml,[^"]+)("\))', h)
    assert old_logo, "logo rule not found"
    chip_uri = old_logo.group(2)
    h = h.replace(chip_uri, MARK_URI)
    assert chip_uri not in h
    # 2. Hero accent line is now a flat teal (mockup), not a gradient text fill.
    for pat in [r'\.hero h1 em\{background:linear-gradient[^}]*\}\n',
                r'html\[data-theme="dark"\] \.hero h1 em\{background:linear-gradient[^}]*\}\n',
                r'@media\(prefers-color-scheme:dark\)\{html:not\(\[data-theme="light"\]\):not\(\[data-theme="dark"\]\) \.hero h1 em\{background:linear-gradient[^}]*\}\}\n']:
        h, n = re.subn(pat, "", h, count=1)
        assert n == 1, pat
    # 3. Configurator panel goes inside the hero grid, after the decision note.
    anchor = '</aside>\n      </div>\n      <div class="catalogue-pulse"'
    assert h.count(anchor) == 1, "hero anchor"
    h = h.replace(anchor, '</aside>' + BAND + '\n      </div>\n      <div class="catalogue-pulse"', 1)
    # 3b. "Better questions.Better choices." lost its space when the <br> is hidden on phones.
    br = "<h2>Better questions.<br>Better choices.</h2>"
    assert h.count(br) == 1
    h = h.replace(br, "<h2>Better questions. <br>Better choices.</h2>", 1)
    # 4. Styles, last in the stylesheet.
    assert h.count("</style>") == 1
    h = h.replace("</style>", CSS + "</style>", 1)
    path.write_text(h, encoding="utf-8")
    print(f"index.html: {n0:,} -> {len(h):,} bytes")
    return chip_uri


def patch_404(path: Path, chip_uri: str):
    h = path.read_text(encoding="utf-8")
    assert chip_uri in h
    h = h.replace(chip_uri, MARK_URI)
    path.write_text(h, encoding="utf-8")
    print("404.html favicon updated")


chip = patch_index(repo / "index.html")
patch_404(repo / "404.html", chip)
