"""Run python3 tools/travel_review.py [--live] [--index inspection.csv].
Run from repository root. Optional CSV headers: url,status (URL Inspection results).
Live checks only read the listed public pages. No notifications or writes.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin,urlsplit
from urllib.request import urlopen
from urllib.error import HTTPError
import argparse,csv,json,re,unicodedata

root='https://globaltravelturist-creator.github.io/'
wp='https://globaltravelturist.wordpress.com/'
wix='https://headless-ubbelwtnpwn-globaltravelturist-1412.wix-site-host.com/'
class Page(HTMLParser):
    def __init__(self,html):
        super().__init__()
        self.text=[]; self.links=[]; self.images=[]; self.title=[]
        self.skip=0; self.heading=False; self.lang=''; self.noindex=False; self.canonical=''
        self.feed(html)
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if t=='html': self.lang=a.get('lang','')
        if t in ('script','style','nav','footer','svg'): self.skip+=1
        if t in ('h1','title'): self.heading=True
        if t=='link' and a.get('rel')=='canonical': self.canonical=a.get('href','')
        if t=='meta' and a.get('name')=='robots': self.noindex='noindex' in a.get('content','').lower()
        if t=='a' and a.get('href'): self.links.append(a['href'])
        if t=='img' and not (a.get('alt') or '').strip(): self.images.append(a.get('src'))
    def handle_endtag(self,t):
        if t in ('script','style','nav','footer','svg'): self.skip=max(0,self.skip-1)
        if t in ('h1','title'): self.heading=False
    def handle_data(self,d):
        if not self.skip:
            self.text.append(d)
            if self.heading:self.title.append(d)

def norm(s):
    return ' '.join(unicodedata.normalize('NFC',s).casefold().split())
def load(url):
    with urlopen(url,timeout=12) as r:
        return Page(r.read(3000000).decode('utf8','replace'))
def report(live=False,index=None):
    urls=set(Path('sitemap.txt').read_text().split())
    pages={}; issues={}; seen={}; similar=[]; videos={}; refs={}; external={}
    if live:
        for u in (wp,wp+'about/',wix):
            try: pages[u]=load(u)
            except HTTPError as e: external[u]='HTTP '+str(e.code)
            except OSError: external[u]='unverified'
    for u in sorted(urls):
        if not u.startswith(root): continue
        path=Path(urlsplit(u).path.lstrip('/'))
        if path.is_dir():path=path/'index.html'
        if path.is_file():pages[u]=Page(path.read_text(encoding='utf8'))
        else:issues[u]=['check route']
    for u,p in pages.items():
        body=norm(' '.join(p.text))
        flags=[]
        if not p.lang or '�' in body or re.search(r'\b(\w{4,})\s+\1\b',body): flags.append('language review')
        if p.noindex or p.canonical!=u:flags.append('check index directives')
        if p.images:flags.append({'review decorative or missing alt':sorted(set(map(str,p.images)))})
        if flags:issues[u]=flags
        if len(body)>180:
            grams={body[i:i+20] for i in range(len(body)-19)}
            for other,g in seen.items():
                if min(len(g),len(grams))>=.8*max(len(g),len(grams)) and len(g&grams)>=.8*max(len(g),len(grams)):similar.append([other,u])
            seen[u]=grams
        for link in set(p.links):
            v=urljoin(u,link).split('#')[0]
            if v.startswith('https://www.youtube.com/watch?'):videos.setdefault(v,[]).append(u)
            if v.startswith((wp,wix,root)) and urlsplit(u).hostname!=urlsplit(v).hostname:
                refs.setdefault(v,[]).append(u)
    if live:
        for v in refs:
            if v in external: continue
            try:
                if v not in pages:load(v)
                external[v]='reachable'
            except HTTPError as e:external[v]='HTTP '+str(e.code)
            except OSError:external[v]='unverified'
    titles=norm(' '.join(' '.join(p.title) for p in pages.values()))
    topics={'nightly budget':'What is left for lodging after meals, transit and fees?',
            'late arrival':'Can I collect the keys after my flight lands?',
            'luggage storage':'Where can I leave bags between checkout and departure?',
            'step-free access':'Is there a route without stairs from the taxi to reception?'}
    status={}
    if index:
        with open(index,encoding='utf-8-sig') as f:status={r['url']:r['status'] for r in csv.DictReader(f)}
    return dict(review=issues,similar=similar,links=refs,checks=external,videoSources=videos,
                englishTitleGapsAndFAQDrafts={k:v for k,v in topics.items() if k not in titles},
                inspection={u:status.get(u,'unknown') for u in sorted(urls)})
if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--live',action='store_true')
    cli.add_argument('--index')
    print(json.dumps(report(**vars(cli.parse_args())),ensure_ascii=False,indent=2))
