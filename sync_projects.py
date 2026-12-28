"""Run after editing gallery articles in index.html. Pass --check for read-only CI."""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
home = root / 'index.html'
index = home.read_text()
cards = re.findall(r'<article data-world=.*?</article>', index, re.S)
projects = []
rows = []
for card in cards:
    link, title = re.search(r'<h3><a href="([\w-]+\.html)">([^<]+)</a>', card).groups()
    role = re.search(r'data-recruiter="([^"]+)"', card)[1]
    rows.append(f'<li><a href="{link}">{title}</a> · {role}</li>')
    projects.append((link, title))
n = len(cards)
assert n and len(set(p[0] for p in projects)) == n

def replace(source, pattern, text):
    result, count = re.subn(pattern, lambda m: text, source)
    if count != 1:
        raise ValueError(pattern)
    return result

for i, card in enumerate(cards):
    index = index.replace(card, re.sub(r'data-world="\d+"', f'data-world="{i}"', card))
index = replace(index, r'0 / \d+ explored', f'0 / {n} explored')
index = replace(index, r'AS\. / 01 — \d+', f'AS. / 01 — {n:02}')
index = replace(index, r'<output id="count">.*?</output>', f'<output id="count">{n} projects</output>')
recruiter = root / 'recruiter.html'
prefix = '<h2>Projects</h2><ul>'
outputs = {home:index, recruiter:replace(recruiter.read_text(), prefix+r'.*?</ul>', prefix+''.join(rows)+'</ul>')}
for i,(link, title) in enumerate(projects):
    prev, label = projects[i-1]
    nxt, name = projects[(i+1)%n]
    path = root / link
    page = replace(path.read_text(), r'<a href="[\w-]+\.html">← [^<]+</a>', f'<a href="{prev}">← {label}</a>')
    outputs[path] = replace(page, r'<footer><a href="[^"]+"><span>Next project</span><strong>[^<]+', f'<footer><a href="{nxt}"><span>Next project</span><strong>{name} ')
for path, value in outputs.items():
    if path.read_text() != value:
        if '--check' in sys.argv:
            sys.exit('Out of sync: '+path.name)
        path.write_text(value)
print(n, 'projects checked')
