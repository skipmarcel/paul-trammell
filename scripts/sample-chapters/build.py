"""
Builds the free sample-chapter PDFs in public/downloads/ from the text on Paul's old Wix home page.

  python3 scripts/sample-chapters/build.py

wix-paras.json is every paragraph of https://www.paultrammell.com/ (rendered in headless Chrome, Dec 2026):
29px centred paragraphs are chapter titles, 15px ones are body text. Needs Google Chrome.
"""
import html
import json
import subprocess
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
paras = json.loads((HERE / 'wix-paras.json').read_text())

BOOKS = [
    {
        'slug': 'identity-crisis-first-five-chapters',
        'title': 'Identity Crisis',
        'genre': 'A nautical thriller',
        'count': 'The first five chapters',
        'cover': 'identity-crisis.jpg',
        'range': (22, 425),
        'amazon': 'https://www.amazon.com/dp/B0G1L7JCPJ',
        'blurb': [
            'Jake, a solo sailor with a history of bad relationships, breaks his own rule and takes a hitchhiker '
            'aboard. Then Jake goes overboard, and Sonia has to learn to sail the boat herself.',
        ],
        'quote': ('A well told suspenseful tale of sailing, love and madness.', 'Webb Chiles'),
    },
    {
        'slug': 'until-they-bury-me-first-four-chapters',
        'title': 'Until They Bury Me',
        'genre': 'A psychological thriller',
        'count': 'The first four chapters',
        'cover': 'until-they-bury-me.jpg',
        'range': (428, 706),
        'amazon': 'https://www.amazon.com/dp/B0CD13KQDZ',
        'blurb': [paras[425]['t'], paras[427]['t']],
        'quote': None,
    },
]


def chapters(start, end):
    out = []
    for p in paras[start:end]:
        text = p['t'].replace('​', '').strip()
        if not text:
            continue
        if p['sz'] >= 24:
            out.append({'title': text, 'body': []})
        else:
            out[-1]['body'].append(text)
    return out


def esc(s):
    return html.escape(s, quote=False)


def build_html(book):
    chs = chapters(*book['range'])
    cover = (ROOT / 'public/images/books' / book['cover']).as_uri()
    toc = ''.join(f'<li><span>{i}</span>{esc(c["title"])}</li>' for i, c in enumerate(chs, 1))
    body = ''
    for i, c in enumerate(chs, 1):
        ps = ''.join(f'<p>{esc(t)}</p>' for t in c['body'])
        body += f'<section class="chapter"><p class="num">Chapter {i}</p><h2>{esc(c["title"])}</h2>{ps}</section>'
    blurb = ''.join(f'<p>{esc(t)}</p>' for t in book['blurb'])
    quote = ''
    if book['quote']:
        quote = f'<blockquote>“{esc(book["quote"][0])}”<cite>— {esc(book["quote"][1])}</cite></blockquote>'
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>{esc(book["title"])}: {esc(book["count"].lower())} — Paul Trammell</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400&display=block" rel="stylesheet">
<style>
@page {{ size: 6in 9in; margin: 0.8in 0.75in 0.85in; }}
@page :first {{ margin: 0; }}
@page body {{
  @bottom-center {{ content: counter(page); font: 9pt 'Source Serif 4', Georgia, serif; color: #6b7780; }}
}}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 10.5pt/1.55 'Source Serif 4', Georgia, serif; color: #1c2a33; }}
.cover {{ page: cover; width: 6in; height: 9in; break-after: page; }}
.cover img {{ display: block; width: 100%; height: 100%; object-fit: cover; }}
.title {{ break-after: page; height: 7.3in; display: flex; flex-direction: column; text-align: center; }}
.title h1 {{ margin-top: 0.6in; font: 30pt/1.05 'DM Serif Display', Georgia, serif; color: #0f2536; }}
.genre {{ margin-top: 10pt; font: italic 11pt 'Source Serif 4', Georgia, serif; color: #4d5b64; }}
.author {{ margin-top: 26pt; font: 600 9pt 'Inter', sans-serif; letter-spacing: 0.18em; text-transform: uppercase; color: #0f2536; }}
.rule {{ width: 40pt; height: 2px; margin: 34pt auto 22pt; background: #c7382a; }}
.count {{ font: 500 8pt 'Inter', sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: #c7382a; }}
.toc {{ list-style: none; margin: 14pt auto 0; text-align: left; }}
.toc li {{ display: flex; gap: 12pt; padding: 3pt 0; font-size: 10.5pt; }}
.toc span {{ width: 14pt; text-align: right; color: #8a959c; font-variant-numeric: lining-nums; }}
.legal {{ margin-top: auto; font-size: 8pt; color: #6b7780; }}
.chapter, .end {{ page: body; }}
.chapter {{ break-before: page; }}
.num {{ margin-top: 0.5in; text-align: center; font: 500 8pt 'Inter', sans-serif; letter-spacing: 0.18em; text-transform: uppercase; color: #c7382a; }}
.chapter h2 {{ margin: 6pt 0 26pt; text-align: center; font: 20pt/1.15 'DM Serif Display', Georgia, serif; font-weight: normal; color: #0f2536; }}
.chapter p:not(.num) {{ text-align: justify; hyphens: auto; text-indent: 1.4em; orphans: 2; widows: 2; }}
.chapter h2 + p {{ text-indent: 0 !important; }}
.end {{ break-before: page; padding-top: 0.6in; text-align: center; }}
.end h2 {{ font: 18pt/1.2 'DM Serif Display', Georgia, serif; font-weight: normal; color: #0f2536; }}
.end p {{ margin-top: 12pt; text-align: left; }}
.end blockquote {{ margin-top: 18pt; font-style: italic; }}
.end cite {{ display: block; margin-top: 4pt; font: 500 8pt 'Inter', sans-serif; font-style: normal; letter-spacing: 0.12em; text-transform: uppercase; color: #4d5b64; }}
.buy {{ display: inline-block; margin-top: 26pt; padding: 10pt 22pt; border-radius: 999px; background: #c7382a; color: #fff;
  font: 600 10pt 'Inter', sans-serif; text-decoration: none; }}
.url {{ margin-top: 10pt !important; text-align: center !important; font-size: 8pt; color: #6b7780; word-break: break-all; }}
</style></head><body>
<div class="cover"><img src="{cover}" alt=""></div>
<div class="title">
  <h1>{esc(book["title"])}</h1>
  <p class="genre">{esc(book["genre"])}</p>
  <p class="author">Paul Trammell</p>
  <div class="rule"></div>
  <p class="count">{esc(book["count"])}</p>
  <ol class="toc">{toc}</ol>
  <p class="legal">© Paul Trammell. All rights reserved. Free to read and share as long as it is not changed.</p>
</div>
{body}
<section class="end">
  <h2>Want to know what happens next?</h2>
  {blurb}
  {quote}
  <a class="buy" href="{book["amazon"]}">Order {esc(book["title"])} on Amazon</a>
  <p class="url">{book["amazon"]}</p>
</section>
</body></html>'''


def main():
    out_dir = ROOT / 'public/downloads'
    out_dir.mkdir(parents=True, exist_ok=True)
    for book in BOOKS:
        with tempfile.TemporaryDirectory() as tmp:
            src = Path(tmp) / 'book.html'
            src.write_text(build_html(book))
            pdf = out_dir / f'{book["slug"]}.pdf'
            subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                            '--virtual-time-budget=10000', f'--print-to-pdf={pdf}', src.as_uri()],
                           check=True, capture_output=True)
            n = len(chapters(*book['range']))
            print(f'{pdf.relative_to(ROOT)}: {n} chapters, {pdf.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
