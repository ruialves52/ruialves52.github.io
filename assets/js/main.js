const root = document.documentElement;
  const btns = document.querySelectorAll('.lang button');
  function setLang(l){
    root.className = l; root.lang = l === 'pt' ? 'pt-PT' : 'en';
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l));
    try{ localStorage.setItem('lang', l); }catch(e){}
  }
  btns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  let saved = null; try{ saved = localStorage.getItem('lang'); }catch(e){}
  setLang(saved || ((navigator.language||'').startsWith('pt') ? 'pt' : 'en'));

  // mobile menu
  const mbtn=document.querySelector('.menu-btn'), mm=document.getElementById('mobile-menu');
  function setMenu(open){ mbtn.setAttribute('aria-expanded',open); mm.hidden=!open; document.body.style.overflow=open?'hidden':''; }
  mbtn.addEventListener('click',()=>setMenu(mbtn.getAttribute('aria-expanded')!=='true'));
  mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && !mm.hidden){ setMenu(false); mbtn.focus(); } });
  // highlight the section in view
  const navLinks=[...document.querySelectorAll('nav a[href^="#"]')].filter(a=>a.getAttribute('href').length>1 && a.getAttribute('href')!=='#top');
  const ids=[...new Set(navLinks.map(a=>a.getAttribute('href').slice(1)))];
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){
        navLinks.forEach(a=>a.setAttribute('aria-current', a.getAttribute('href')==='#'+en.target.id ? 'true':'false'));
      }});
    },{rootMargin:'-45% 0px -50% 0px'});
    ids.forEach(id=>{ const el=document.getElementById(id); if(el) io.observe(el); });
  }

  // email: assembled here so it is not written in the page for address harvesters
  const emailLink=document.getElementById('email-link');
  if(emailLink){
    const parts=['contacto','ruialves.pt'];
    emailLink.setAttribute('href','mailto:'+parts.join('@'));
    emailLink.setAttribute('title',parts.join('@'));
    emailLink.hidden=false;
  }
