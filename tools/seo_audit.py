from pathlib import Path
from urllib.parse import urlsplit, urljoin, unquote
from html.parser import HTMLParser
import xml.etree.ElementTree as ET
BASE='https://globaltravelturist-creator.github.io/'
# Google's ownership verification file contains a plain-text token, not a page title.
GOOGLE_VERIFICATION_FILE = Path('google962c2e6376c65251.html')
class Page(HTMLParser):
 def __init__(self):
  super().__init__(); self.links=[]; self.alt=[]; self.title=False
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='title': self.title=True
  if tag in ('a','link') and a.get('href'): self.links.append(a['href'])
  if tag=='link' and a.get('hreflang'): self.alt.append(a['href'])
def target(url):
 p=unquote(urlsplit(url).path).lstrip('/')
 return Path(p+'index.html' if not p or p.endswith('/') else p)
pages={}
for f in Path('.').rglob('*.html'):
 if f.parts[0]=='.git': continue
 p=Page();p.feed(f.read_text(encoding='utf-8'));pages[f]=p
errors=[]
for loc in ET.parse('sitemap.xml').getroot().iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'):
 if not target(loc.text).is_file(): errors.append(('sitemap',loc.text))
for f,p in pages.items():
 u=urljoin(BASE,str(f))
 if f != GOOGLE_VERIFICATION_FILE and not p.title: errors.append(('title',str(f)))
 for link in p.links:
  v=urljoin(u,link)
  if urlsplit(v).netloc==urlsplit(BASE).netloc and not target(v).exists(): errors.append(('link',str(f),link))
 for alt in p.alt:
  other=pages.get(target(alt))
  if other is None or not any(target(a)==f for a in other.alt): errors.append(('hreflang',str(f),alt))
for e in errors: print(*e)
print(len(pages),'HTML pages;',len(errors),'issues')
raise SystemExit(bool(errors))
