(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)),
catalog=JSON.parse($('#catalog').textContent),listing=$('#listing'),viewer=$('#viewer'),grid=$('#grid'),more=$('#more'),
modal=$('dialog'),term=$('#term'),nav=$('#nav'),menu=$('#menu'),dest=$('details'),notice=$('#notice');
let saved=new Set(),storeKey='global-travel-turist:bookmarks',local=true,number=0,limit=6,timer,mode='',previous='';
try{saved=new Set(JSON.parse(localStorage.getItem(storeKey)||'[]'))}catch(e){local=false}
function refresh(){
 for(const b of all('[data-save]')){
 const active=saved.has(b.dataset.save);
 b.setAttribute('aria-pressed',active);b.title=active?'Remove from saved':'Save story';b.setAttribute('aria-label',b.title);
 }
 $('.saved-link').classList.toggle('active',saved.size>0);
}
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');dest.open=false}
function filter(){
 if(!grid)return;
 let matched=0;
 for(const a of all('#grid .card')){
 const visible=mode==='saved'?saved.has(a.dataset.key):mode==='all'?a.dataset.region!=='fiction':a.dataset.region===mode;
 a.hidden=!visible||++matched>limit;
 }
 $('.empty').hidden=matched!==0;
 more.hidden=matched<=limit;
 for(const a of all('.filters a')){
 const selected=a.hash==='#'+mode;a.classList.toggle('selected',selected);
 if(selected)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
 }
}
function go(){
 if(!listing){refresh();return}
 const hash=location.hash.slice(1),page=hash.startsWith('read/')?document.getElementById('read-'+hash.slice(5)):null;
 if(hash==='main')return;
 if(page){
 listing.hidden=true;
 viewer.replaceChildren(page.content.cloneNode(true));document.title=viewer.querySelector('h1').textContent+' | Global Travel Turist';
 window.scrollTo(0,0);previous='read';refresh();return;
 }
 viewer.replaceChildren();listing.hidden=false;document.title='Global Travel Turist';
 mode=['brazil','portugal','greece','vietnam','saved','fiction'].includes(hash)?hash:'all';
 const sub=mode==='saved'||mode==='fiction';
 $('.hero').hidden=sub;$('.filters').hidden=!sub?false:true;$('#back').hidden=!sub;
 $('#section-title').textContent=mode==='saved'?'Saved stories':mode==='fiction'?'Fiction & satire':'Travel journal';
 if(previous!=='read')limit=6;
 previous=mode;
 filter();refresh();
 if(hash==='top'||!hash||sub)window.scrollTo(0,0);else $('#journal').scrollIntoView();
}
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-save]'),a=e.target.closest('a');
 if(!dest.contains(e.target))dest.open=false;
 if(a||(!nav.contains(e.target)&&!menu.contains(e.target)))closeMenu();
 if(a&&modal.open)modal.close();
 if(a&&a.href===location.href&&listing)go();
 if(a&&a.hasAttribute("data-to-top")){e.preventDefault();window.scrollTo(0,0);return;}
 if(!b)return;
 const id=b.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem(storeKey,JSON.stringify([...saved]))}catch(e){local=false}
 notice.textContent=saved.has(id)?(local?'Story saved':'Saved for this session'):'Removed from saved';
 clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',1900);
 refresh();if(mode==='saved')filter();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('ł','l');
function search(){
 const query=norm(term.value.trim()).split(/\s+/);const m=$('#matches');m.replaceChildren();
 for(const p of catalog){
 const text=norm([p.title,p.region,p.keywords].join(' '));
 if(!query.every(w=>text.includes(w)))continue;
 const a=document.createElement('a'),t=document.createElement('small');a.href=p.href;t.textContent=p.region;
 a.append(t,document.createTextNode(p.title));m.append(a);
 }
 if(!m.children.length){let msg=document.createElement('p');msg.textContent='No stories found. Try another place or topic.';m.append(msg)}
 m.scrollTop=0;
}
$('#find').onclick=()=>{closeMenu();term.value='';search();modal.showModal();term.focus()};
term.oninput=search;modal.addEventListener('click',e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()});
if(listing){
 const slides=all('.slide');
 function slide(change){number=(number+change+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==number);$('#current').textContent=String(number+1).padStart(2,'0')}
 $('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
 more.onclick=()=>{const first=$('#grid [hidden] a');limit+=6;filter();if(first&&!first.parentNode.hidden)first.focus({preventScroll:true})};
 window.addEventListener('hashchange',go);
}
go();
})();