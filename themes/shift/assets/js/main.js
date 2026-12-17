const filterButtons=[...document.querySelectorAll('#filters button')];
const search=document.querySelector('#articleSearch');
const rows=[...document.querySelectorAll('.article-row')];
const homeLimit=Number(document.querySelector('#storyResults')?.dataset.homeLatest||0);
const empty=document.querySelector('#empty');
const count=document.querySelector('#resultCount');
let category='All';
function update(){
  if(!search)return;
  let visible=0;
  const query=search.value.trim().toLowerCase();
  rows.forEach(row=>{
    const homeDefault=homeLimit>0&&category==='All'&&!query;
    const match=(!homeDefault||(row.dataset.featured!=="true"&&visible<homeLimit))&&(category==='All'||(row.dataset.categories||'').split('|').includes(category))&&row.textContent.toLowerCase().includes(query);
    row.hidden=!match;if(match)visible++;
  });
  empty.hidden=visible!==0;
  count.textContent=visible+(visible===1?' article':' articles');
  filterButtons.forEach(b=>{const selected=b.dataset.category===category;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected))});
}
function choose(c){category=c;update();document.querySelector('#stories')?.scrollIntoView()}
filterButtons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;update()}));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();choose(b.dataset.filter)}));
search?.addEventListener('input',update);
if(search){const p=new URLSearchParams(location.search);if(p.has('search'))search.value=p.get('search');if(filterButtons.some(b=>b.dataset.category===p.get('category')))category=p.get('category');update()}
document.querySelector('#copyLink')?.addEventListener('click',async()=>{const status=document.querySelector('#copyStatus');try{await navigator.clipboard.writeText(location.href);status.textContent='Link copied.'}catch{status.textContent='Copy the URL from your address bar.'}});
const tickerButton=document.querySelector('.ticker-control'),movingBanner=document.querySelector('.moving-banner');
tickerButton?.addEventListener('click',()=>{const paused=movingBanner.classList.toggle('paused');tickerButton.textContent=paused?'▶':'Ⅱ';tickerButton.setAttribute('aria-pressed',String(paused));tickerButton.setAttribute('aria-label',paused?'Resume moving banner':'Pause moving banner');tickerButton.title=paused?'Resume moving banner':'Pause moving banner'});

// Light and dark editions share the original pink branding.
const themeToggle=document.querySelector('#themeToggle');
function syncThemeButton(){
  if(!themeToggle)return;
  const dark=document.documentElement.dataset.theme==='dark';
  themeToggle.setAttribute('aria-pressed',String(dark));
  themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  themeToggle.title=dark?'Switch to light mode':'Switch to dark mode';
  themeToggle.querySelector('.theme-icon').textContent=dark?'☀':'☾';
}
themeToggle?.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('4theshift-theme',next)}catch(e){}
  syncThemeButton();
});
syncThemeButton();

// Contact enquiry types; form service and submission handling remain unchanged.
const contactTopic=document.querySelector('#fts-topic');
if(contactTopic){
  const topics=[['Work with us','work-with-us'],['Corrections & complaints','correction']];
  const fallback=[...contactTopic.options].find(o=>o.value==='Something else');
  for(const [label] of topics){
    if(![...contactTopic.options].some(o=>o.value===label)){
      const option=new Option(label,label);
      contactTopic.add(option,fallback||null);
    }
  }
  const selected=new URLSearchParams(location.search).get('topic');
  const match=topics.find(([,key])=>key===selected);
  if(match)contactTopic.value=match[0];
}
