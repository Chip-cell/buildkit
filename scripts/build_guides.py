"""Build the search-friendly guide pages in /guides/ and the sitemap.
Prices come only from data/guide-prices.json. Re-check the stores, update that file (including
"checked"), then run from the repo root:  python3 scripts/build_guides.py"""
import datetime, html, json, os, re

BASE = 'https://www.buildkit.co.in/'
data = json.load(open('data/guide-prices.json', encoding='utf-8'))
ICON = re.search(r'<link rel="icon"[^\n]*', open('404.html', encoding='utf-8').read()).group(0)
CHIP = re.search(r'href="([^"]+)"', ICON).group(1)
day = datetime.date.fromisoformat(data['checked'])
WHEN, MONTH = f'{day.day} {day:%B %Y}', f'{day:%B %Y}'
esc = html.escape
LAP = sorted(data['laptops'], key=lambda l: l['price'])

def rs(n):
    s = str(int(n)); head, tail = s[:-3], s[-3:]
    head = re.sub(r'(?<=\d)(?=(\d\d)+$)', ',', head)
    return '₹' + (head + ',' + tail if head else tail)

CSS = '''@font-face{font-family:Archivo;src:url(../assets/fonts/archivo.woff2) format("woff2");font-weight:400 800;font-stretch:100% 125%;font-display:swap}@font-face{font-family:Archivo;src:url(../assets/fonts/archivo-rupee.woff2) format("woff2");font-weight:400 800;font-stretch:100% 125%;font-display:swap;unicode-range:U+20B9}
:root{color-scheme:light;--ink:#101719;--muted:#4D5B61;--teal:#155E63;--soft:#DDECEB;--panel:#EDF2F3;--line:#D2DCDF;--bg:#F8FAFA;--on:#fff}
@media(prefers-color-scheme:dark){html:not([data-theme="light"]){color-scheme:dark;--ink:#EDF2F3;--muted:#A8B5BC;--teal:#74C3BF;--soft:#1D3437;--panel:#1D292D;--line:#2F3E43;--bg:#101719;--on:#0E1517}}
html[data-theme="dark"]{color-scheme:dark;--ink:#EDF2F3;--muted:#A8B5BC;--teal:#74C3BF;--soft:#1D3437;--panel:#1D292D;--line:#2F3E43;--bg:#101719;--on:#0E1517}
*{box-sizing:border-box}html{scroll-behavior:smooth}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg);color:var(--ink);font:16.5px/1.6 Archivo,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;overflow-wrap:break-word}
a{color:var(--teal);text-underline-offset:3px}a:focus-visible{outline:2px solid var(--teal);outline-offset:3px;border-radius:4px}
.in{max-width:860px;margin:0 auto;padding:0 18px}
header{border-bottom:1px solid var(--line)}header .in{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:62px}
h1,h2,h3,.logo{font-stretch:112%;letter-spacing:-.012em}.logo{display:inline-flex;align-items:center;gap:9px;font-weight:800;font-size:22px;color:var(--ink);text-decoration:none}.logo img{width:30px;height:30px;border-radius:9px}
header nav{display:flex;gap:16px;font-size:15px}header nav a{text-decoration:none;padding:10px 0}header nav a{white-space:nowrap}@media(max-width:480px){header nav{gap:13px;font-size:14px}.logo{font-size:20px;gap:7px}.logo img{width:26px;height:26px}}
.crumb{font-size:14px;color:var(--muted);margin:20px 0 0}
h1{font-size:clamp(28px,6.4vw,42px);line-height:1.12;letter-spacing:-.03em;margin:12px 0 12px;text-wrap:balance}
h2{font-size:clamp(21px,4.4vw,27px);line-height:1.22;letter-spacing:-.02em;margin:38px 0 10px}h3{font-size:18px;line-height:1.3;margin:0}
p{margin:0 0 14px;max-width:68ch}.lead{font-size:18px;color:var(--muted)}li{margin:7px 0;max-width:66ch}ul,ol{padding-left:22px;margin:0 0 16px}
.date{font-size:14.5px;color:var(--muted);background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:11px 14px;margin:0 0 20px;max-width:none}
.pick{background:var(--soft);border-radius:14px;padding:18px 20px;margin:22px 0}.pick h2{margin:0 0 8px;font-size:20px}.pick ul{margin:0}
.lap{border-top:1px solid var(--line);padding:18px 0}.lap:last-of-type{border-bottom:1px solid var(--line)}
.top{display:flex;justify-content:space-between;gap:6px 16px;align-items:baseline;flex-wrap:wrap}.price{font-size:20px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap}
.model{font-size:14px;color:var(--muted);margin:2px 0 8px}.spec{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:15px;margin:0 0 8px;padding:0;list-style:none}.spec li{margin:0}.lap p{margin:0 0 8px}
.tw{overflow-x:auto;margin:0 0 16px;border:1px solid var(--line);border-radius:12px}table{border-collapse:collapse;width:100%;font-size:15.5px}th,td{text-align:left;padding:10px 13px;border-bottom:1px solid var(--line);vertical-align:top}tr:last-child td{border-bottom:0}th{background:var(--panel);font-size:14px}td.n,th.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.btn{display:inline-block;background:var(--teal);color:var(--on);font-weight:650;text-decoration:none;border-radius:10px;padding:12px 18px;margin:4px 8px 8px 0}
footer{border-top:1px solid var(--line);margin-top:46px;padding:22px 0 40px;font-size:14.5px;color:var(--muted)}'''

PAGES = []
def shell(slug, title, h1, desc, body, ld, crumb):
    url = BASE + 'guides/' + (slug + '.html' if slug else '')
    items = [('BuildKit', BASE), ('Guides', BASE + 'guides/')] + ([(h1, url)] if slug else [])
    graph = [dict(ld, url=url, inLanguage='en-IN', dateModified=data['checked'], publisher={'@type': 'Organization', 'name': 'BuildKit', 'url': BASE}),
             {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': n, 'item': u} for i, (n, u) in enumerate(items, 1)]}]
    out = f'''<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>try{{var t=localStorage.getItem("bk-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}}catch(e){{}}</script>
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="BuildKit">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta name="theme-color" content="#155E63">
{ICON}
<style>
{CSS}
</style>
<script type="application/ld+json">{json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False)}</script>
</head>
<body>
<header><div class="in"><a class="logo" href="/"><img src="{CHIP}" alt="" width="30" height="30">BuildKit</a><nav aria-label="Main"><a href="/guides/">Guides</a><a href="/#laptop">Laptops</a><a href="/#build">Build a PC</a></nav></div></header>
<main class="in">
<p class="crumb"><a href="/">BuildKit</a> &rsaquo; {crumb}</p>
<h1>{esc(h1)}</h1>
{body}
</main>
<footer><div class="in"><p>BuildKit is not affiliated with the stores or brands named here. Prices are dated snapshots, so check the store before you pay.</p><p>Found a mistake? <a href="mailto:buildkitindia@gmail.com">buildkitindia@gmail.com</a></p></div></footer>
</body>
</html>
'''
    open('guides/' + (slug or 'index') + '.html', 'w', encoding='utf-8').write(out)
    PAGES.append((slug, h1, desc, url))

DATE = f'<p class="date">Prices and stock checked on <b>{WHEN}</b>. They change often, so check the store page before you buy.</p>'

def card(l):
    return (f'<article class="lap" id="{l["id"].lower()}"><div class="top"><h3>{esc(l["name"])}</h3><span class="price">{rs(l["price"])}</span></div>'
            f'<p class="model">Model: {esc(l["model"])}</p><ul class="spec"><li>{esc(l["cpu"])}</li><li>{l["ram"]} memory</li><li>{l["ssd"]} SSD</li>'
            + (f'<li>{l["gpu"]}</li>' if l['gpu'] != 'Built-in' else '') + f'<li>{esc(l["screen"])}</li></ul><p>{esc(l["note"])}</p>'
            f'<p><a href="{esc(l["url"])}" rel="nofollow noopener" target="_blank" aria-label="See {esc(l["name"])} {esc(l["model"])} on {l["store"]}">See it on {l["store"]}</a></p></article>')

def by(i): return next(l for l in LAP if l['id'] == i)
def ref(i, why):
    l = by(i); return f'<li><b><a href="#{i.lower()}">{esc(l["name"])}</a></b>, {rs(l["price"])}: {why}</li>'

def laptops(slug, title, h1, desc, lead, keep, first, advice):
    ls = [l for l in LAP if keep(l)]
    body = (f'<p class="lead">{lead}</p>{DATE}<section class="pick"><h2>Where to start</h2><ul>' + ''.join(ref(*f) for f in first) + '</ul></section>'
            f'<h2>All {len(ls)} laptops, cheapest first</h2>' + ''.join(card(l) for l in ls) + advice +
            '<h2>How this list was made</h2><p>We looked for new laptops from known brands that were in stock on Flipkart on the date above, with Windows included. Specifications are as listed by the seller. We have not tested these laptops ourselves, so read a review of the exact model before you pay.</p>'
            '<p><a class="btn" href="/#laptop">Search more laptops</a></p>')
    assert all(any(l['id'] == f[0] for l in ls) for f in first)
    shell(slug, title, h1, desc, body, {'@type': 'Article', 'headline': h1, 'description': desc}, '<a href="./">Guides</a>')

plain = lambda l: l['gpu'] == 'Built-in'
laptops('laptops-under-60000', f'Laptops Under ₹60,000 in India ({MONTH})', 'Laptops under ₹60,000',
  f'Laptops under ₹60,000 that were in stock in India on {WHEN}, with real prices, what each one is good for and what to watch out for.',
  'At this price the biggest difference is memory. Some laptops have 16GB and some have 8GB for almost the same money.',
  lambda l: plain(l) and l['price'] < 60000,
  [('COMGHA9RYJRG8JE6', '16GB of memory and a Core i5.'), ('COMHT537XCFSEPPY', '16GB, six cores and only 1.4 kg.'), ('COMHSHD26DUREK2X', 'if ₹40,000 is your real limit.')],
  '<h2>What to check at this price</h2><ul><li><b>Take 16GB if you can.</b> Windows, a browser and a video call can fill 8GB.</li><li><b>Some memory is fixed.</b> The Ryzen 3 7320U and Ryzen 5 7520U use memory that is soldered in, so you cannot add more later.</li><li><b>A bigger number is not always newer.</b> The Ryzen 5 7520U has four cores of an older design. The Ryzen 5 7430U has six.</li><li><b>These are not gaming laptops.</b> For games, see <a href="gaming-laptops-under-1-lakh.html">gaming laptops under ₹1 lakh</a>.</li></ul>')
laptops('laptops-under-80000', f'Laptops Under ₹80,000 in India ({MONTH})', 'Laptops from ₹60,000 to ₹80,000',
  f'Laptops between ₹60,000 and ₹80,000 in stock in India on {WHEN}. All have 16GB memory. Prices, strengths and what to check.',
  'Every laptop here has 16GB of memory and a 512GB SSD. You are choosing on weight, screen, processor and warranty.',
  lambda l: l['ram'] == '16GB' and 60000 <= l['price'] < 80000,
  [('COMGZUYDGFJGHZR4', 'a light metal all-rounder at the lower end.'), ('COMHDZXVH7TGHMJP', 'a smaller 14-inch laptop with a newer processor.'), ('COMHCQ5E5A5TZUVJ', 'an OLED screen, if your software runs on Arm.')],
  '<h2>What to check at this price</h2><ul><li><b>Snapdragon laptops are different.</b> They run Windows on an Arm chip. Everyday apps work, but some engineering software, older printers and many games do not.</li><li><b>Letters matter on Intel chips.</b> A “U” chip saves battery. An “H” chip is faster under load but uses more power.</li><li><b>Compare warranties.</b> The laptops here range from one to three years.</li><li><b>Spending less?</b> See <a href="laptops-under-60000.html">laptops under ₹60,000</a>.</li></ul>')
gaming = lambda l: 'RTX' in l['gpu']
laptops('gaming-laptops-under-1-lakh', f'Gaming Laptops Under ₹1 Lakh in India ({MONTH})', 'Gaming laptops under ₹1 lakh',
  f'Gaming laptops under ₹1 lakh in stock in India on {WHEN}, with prices, graphics memory and one RTX 4050 model.',
  'Most laptops under ₹1 lakh have an RTX 3050. When we checked, one had the faster RTX 4050 for ₹90,500.',
  lambda l: gaming(l) and 70000 < l['price'] < 100000,
  [('VICTUS15FB3130AX', 'the only RTX 4050 here. Check it first.'), ('COMHCQ4TNZJDSNGQ', 'if that one is gone: 1TB of storage and a 2-year warranty.'), ('COMGKC6YAWGQPZZY', 'the cheapest way in, with an older processor.')],
  '<h2>What to check at this price</h2><ul><li><b>4GB or 6GB of graphics memory.</b> New games often need more than 4GB, even at 1080p. The listing title tells you which one you get.</li><li><b>Graphics power, in watts.</b> The same card runs faster with more power. Sellers often leave it out, so ask or look for a review.</li><li><b>Laptop and desktop cards are not equal.</b> A laptop RTX 3050 is slower than a desktop card with a similar name.</li><li><b>Playing at a desk?</b> A <a href="gaming-pc-build-under-1-lakh.html">₹1 lakh gaming PC</a> is easier to upgrade later.</li></ul>')
laptops('gaming-laptops-under-1-5-lakh', f'Gaming Laptops Under ₹1.5 Lakh in India ({MONTH})', 'Gaming laptops under ₹1.5 lakh',
  f'Gaming laptops from ₹1 lakh to ₹1.5 lakh in stock in India on {WHEN}. RTX 4050 and RTX 5050 compared, with prices.',
  'This budget gets you an RTX 4050 with 6GB or an RTX 5050 with 8GB. The cheapest RTX 5050 costs about the same as the dearest RTX 4050 here, so compare before you pay. There is also one RTX 4050 laptop <a href="gaming-laptops-under-1-lakh.html">under ₹1 lakh</a>.',
  lambda l: gaming(l) and '3050' not in l['gpu'] and 100000 <= l['price'] < 150000,
  [('COMHHP7KE5B8QNR9', 'the lowest price here for an RTX 5050.'), ('COMHPQ7ZHJGYRJHH', 'the lowest price here for an RTX 4050.'), ('COMHPPZS4ADVNGZM', 'an RTX 5050 with 1TB of storage.')],
  '<h2>RTX 4050 or RTX 5050?</h2><p>The RTX 5050 is newer and has 8GB of graphics memory instead of 6GB. If the prices are close, take the RTX 5050. An RTX 4050 makes sense when it saves you ₹15,000 or more.</p><h2>What to check at this price</h2><ul><li><b>Graphics power, in watts.</b> A higher limit means more speed from the same card.</li><li><b>Cooling.</b> Look for a review that plays games for at least 30 minutes, not one short test.</li><li><b>Storage.</b> Big games can take over 100GB each, so 512GB fills quickly. Check for a second SSD slot.</li></ul>')

pc = data['pc']; total = sum(p['price'] for p in pc)
assert total < 100000
parts = '<div class="tw"><table><thead><tr><th>Part</th><th>What we chose</th><th class="n">Price</th></tr></thead><tbody>' + ''.join(
    f'<tr><td>{p["part"]}</td><td><a href="{esc(p["url"])}" rel="nofollow noopener" target="_blank">{esc(p["name"])}</a></td><td class="n">{rs(p["price"])}</td></tr>' for p in pc) + f'<tr><td><b>Total</b></td><td></td><td class="n"><b>{rs(total)}</b></td></tr></tbody></table></div>'
h1 = 'Gaming PC build under ₹1 lakh'
desc = f'A complete gaming PC for {rs(total)} using parts in stock in India on {WHEN}: Ryzen 5 5600, RX 7600 8GB, 16GB memory and 1TB SSD.'
shell('gaming-pc-build-under-1-lakh', f'Gaming PC Build Under ₹1 Lakh in India ({MONTH})', h1, desc,
  f'<p class="lead">This build costs {rs(total)} and is made for 1080p gaming. Every part was in stock at {" or ".join(sorted({p["store"] for p in pc}))}. The table shows the lower price of the two.</p>{DATE}<h2>The parts</h2>{parts}'
  '<p>The total does not include delivery, Windows, a monitor, a keyboard or a mouse.</p><h2>Why these parts</h2><ul>' + ''.join(f'<li><b>{p["part"]}:</b> {p["note"]}</li>' for p in pc) +
  '</ul><h2>Do the parts fit together?</h2><ul><li>The processor and motherboard both use the AM4 socket.</li><li>The motherboard takes DDR4 memory, which is what we chose.</li><li>The graphics card is 229mm long and the case allows 300mm.</li><li>The micro-ATX motherboard fits the case.</li><li>The motherboard came out before some of these processors. Ask the store whether its BIOS is new enough for the Ryzen 5 5600.</li><li>The power supply has the 8-pin connector that the graphics card needs.</li></ul>'
  '<h2>What to change</h2><ul><li><b>You want the most speed for ₹1 lakh:</b> take a Radeon RX 9060 XT 8GB. It is about a third faster in published game tests, but you give up Wi-Fi and half the storage to stay in budget.</li><li><b>You want to spend less:</b> a 512GB drive saves money, but you will need to delete games more often.</li><li><b>You want to upgrade for years:</b> AM4 is AMD’s older platform. An AM5 build costs more today and leaves more room for new processors later.</li></ul>'
  '<h2>PC or laptop for ₹1 lakh?</h2><p>If you play at a desk, the PC gives you more graphics memory, more storage and parts you can replace. If you need to carry it, get a laptop. See the <a href="gaming-pc-vs-gaming-laptop.html">full comparison</a>.</p><p><a class="btn" href="/#b=100000&amp;r=1080&amp;u=aaa">Open this build in the PC builder</a></p>',
  {'@type': 'Article', 'headline': h1, 'description': desc}, '<a href="./">Guides</a>')

k = by('VICTUS15FB3130AX'); h1 = 'Gaming PC or gaming laptop for ₹1 lakh?'
desc = f'What ₹1 lakh buys in India as a gaming PC and as a gaming laptop, using prices from {WHEN}, and how to decide between them.'
shell('gaming-pc-vs-gaming-laptop', 'Gaming PC vs Gaming Laptop for ₹1 Lakh: Which Should You Buy?', h1, desc,
  f'<p class="lead">Buy the PC if you play in one place. Buy the laptop if you need to carry it to class or travel with it.</p>{DATE}<h2>What the money buys</h2><div class="tw"><table><thead><tr><th></th><th>Gaming PC</th><th>Gaming laptop</th></tr></thead><tbody>'
  f'<tr><td>Example</td><td><a href="gaming-pc-build-under-1-lakh.html">Our ₹1 lakh build</a></td><td><a href="gaming-laptops-under-1-lakh.html#{k["id"].lower()}">{esc(k["name"])}</a></td></tr>'
  f'<tr><td>Price</td><td>{rs(total)}</td><td>{rs(k["price"])}</td></tr><tr><td>Graphics card</td><td>Desktop RX 7600, 8GB</td><td>Laptop RTX 4050, 6GB</td></tr><tr><td>Memory</td><td>16GB</td><td>16GB</td></tr><tr><td>Storage</td><td>1TB</td><td>512GB</td></tr>'
  '<tr><td>Screen, keyboard, Windows</td><td>Not included</td><td>Included</td></tr><tr><td>Works in a power cut</td><td>Only with a UPS</td><td>Yes, on battery</td></tr><tr><td>Replace the graphics card later</td><td>Yes</td><td>No</td></tr></tbody></table></div>'
  '<h2>Choose the PC if</h2><ul><li>You play at the same desk every day.</li><li>You already have a monitor, keyboard and mouse.</li><li>You want more storage and graphics memory, and parts you can upgrade later.</li></ul><h2>Choose the laptop if</h2><ul><li>You need one computer for college and games.</li><li>You live in a hostel or move often.</li><li>You are starting with nothing. A screen, keyboard and Windows add to the price of a PC.</li></ul>'
  '<h2>A third option</h2><p>Some students buy a cheaper laptop for college now and build a PC later. If games can wait, look at <a href="laptops-under-60000.html">laptops under ₹60,000</a>.</p><p><a class="btn" href="/#quiz">Answer 10 questions to decide</a></p>',
  {'@type': 'Article', 'headline': h1, 'description': desc}, '<a href="./">Guides</a>')

h1 = 'Laptop buying checklist'
desc = 'What to check before you buy a laptop in India: exact model number, memory, processor, screen, graphics power, ports, warranty and returns.'
shell('laptop-buying-checklist', 'Laptop Buying Checklist for India: 10 Things to Check', h1, desc,
  '<p class="lead">Go through this list with the product page open. It takes about five minutes and catches most expensive mistakes.</p><h2>Before you compare prices</h2><ol>'
  '<li><b>Find the exact model number.</b> One laptop name can cover many versions with different screens and memory. The code, such as 15-fa2196TX, tells you which one you get.</li>'
  '<li><b>Check the memory size.</b> 16GB is a comfortable amount today. 8GB is enough only for light use.</li><li><b>Ask if the memory can be changed.</b> If it is soldered in, you can never add more. Some laptops have one fixed part and one free slot.</li>'
  '<li><b>Read the full processor name.</b> “Core i5” alone says little. The generation and the last letter matter: U chips save battery, H and HX chips are faster and use more power.</li><li><b>Check the storage.</b> 512GB suits most people. See whether there is a second SSD slot.</li></ol>'
  '<h2>Things that sellers often leave out</h2><ol start="6"><li><b>Screen brightness and colour.</b> Below about 250 nits is hard to see near a window. A low sRGB figure means dull colours. If neither is listed, look for a review.</li>'
  '<li><b>Graphics power, for gaming laptops.</b> The same graphics card can run at very different power limits. More watts means more speed.</li><li><b>Battery size.</b> Look for watt-hours (Wh). “Up to 10 hours” is measured with very light use.</li></ol>'
  '<h2>Before you pay</h2><ol start="9"><li><b>Warranty and service.</b> Check how long it lasts, whether someone comes to you, and whether there is a service centre in your city.</li><li><b>Returns.</b> Many online laptop sales offer replacement only, not a refund. Film yourself opening the box and test it within the return window.</li></ol>'
  '<h2>On the first day</h2><ul><li>Match the model number on the box with your order.</li><li>In Windows, open Settings, System, About and check the memory and processor.</li><li>Test every port, the keyboard, the webcam, the speakers and charging.</li><li>Look for dead pixels on a plain white and a plain black screen.</li></ul>'
  '<h2>Shop by budget</h2><ul><li><a href="laptops-under-60000.html">Laptops under ₹60,000</a></li><li><a href="laptops-under-80000.html">Laptops from ₹60,000 to ₹80,000</a></li><li><a href="gaming-laptops-under-1-lakh.html">Gaming laptops under ₹1 lakh</a></li></ul><p><a class="btn" href="/#compare">Compare two laptops</a></p>',
  {'@type': 'Article', 'headline': h1, 'description': desc}, '<a href="./">Guides</a>')

h1 = 'How to check that PC parts work together'
desc = 'A simple PC compatibility checklist: processor socket, memory type, graphics card length, power supply, cooler height and case size.'
shell('pc-parts-compatibility-checklist', 'PC Parts Compatibility Checklist: 8 Checks Before You Buy', h1, desc,
  '<p class="lead">Most build mistakes come down to eight checks. Do them in this order, before you order anything.</p><h2>The eight checks</h2><div class="tw"><table><thead><tr><th>Check</th><th>What must match</th></tr></thead><tbody>'
  '<tr><td>1. Processor and motherboard</td><td>The same socket, such as AM4, AM5 or LGA1700</td></tr><tr><td>2. BIOS version</td><td>The motherboard supports your exact processor. An older board may need an update first.</td></tr><tr><td>3. Memory</td><td>DDR4 or DDR5, whichever the motherboard takes. They do not fit each other’s slots.</td></tr>'
  '<tr><td>4. Case and motherboard</td><td>The case lists your board size: ATX, micro-ATX or mini-ITX</td></tr><tr><td>5. Graphics card length</td><td>Shorter than the limit given for the case</td></tr><tr><td>6. Cooler height</td><td>Lower than the limit given for the case. The cooler must also list your socket.</td></tr>'
  '<tr><td>7. Power supply</td><td>At least the wattage the graphics card maker recommends, with the right connectors</td></tr><tr><td>8. SSD</td><td>A free M.2 slot that supports NVMe</td></tr></tbody></table></div>'
  '<h2>A worked example</h2><p>These are the numbers from our <a href="gaming-pc-build-under-1-lakh.html">₹1 lakh gaming PC</a>.</p><ul><li>Ryzen 5 5600 and MSI B550M PRO-VDH WiFi: both AM4.</li><li>The board takes DDR4, and the memory is DDR4-3200.</li><li>The graphics card is 229mm and the case allows 300mm. That leaves 71mm.</li><li>The graphics card asks for a 550W supply and one 8-pin connector. The supply is 550W and has that plug.</li></ul>'
  '<h2>Mistakes that are easy to make</h2><ul><li><b>No picture on the screen.</b> Processors whose names end in F have no built-in graphics. You need a graphics card.</li><li><b>Plugging the monitor into the motherboard.</b> Plug it into the graphics card.</li><li><b>Forgetting front fans or a radiator.</b> They take space from the graphics card.</li><li><b>Mixing cables between power supplies.</b> They can look the same and be wired differently, which can destroy your parts.</li></ul>'
  '<h2>Let BuildKit check for you</h2><p>The PC builder checks sockets, memory type, sizes and power as you choose parts.</p><p><a class="btn" href="/#build">Open the PC builder</a></p>',
  {'@type': 'Article', 'headline': h1, 'description': desc}, '<a href="./">Guides</a>')

listed = list(PAGES)
h1 = 'Laptop and PC buying guides'
desc = 'Buying guides for India with dated store prices: laptops by budget, gaming laptops, a ₹1 lakh gaming PC build and simple checklists.'
shell('', 'Laptop and PC Buying Guides for India | BuildKit', h1, desc,
  '<p class="lead">Short guides with real store prices and the date we checked them.</p>' + ''.join(f'<article class="lap"><h3><a href="{s}.html">{esc(h)}</a></h3><p style="margin-top:6px">{esc(d)}</p></article>' for s, h, d, _ in listed) + '<p style="margin-top:22px"><a class="btn" href="/">Open BuildKit</a></p>',
  {'@type': 'CollectionPage', 'name': h1, 'description': desc}, 'Guides')

urls = [BASE, BASE + 'guides/'] + [p[3] for p in listed]
open('sitemap.xml', 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{u}</loc><lastmod>{data["checked"]}</lastmod></url>\n' for u in urls) + '</urlset>\n')
print(len(urls), 'URLs')
