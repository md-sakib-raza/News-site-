
(function(){
  function setupGlobal(){
    NewsStorage.init();
    const { $, $$, getQuery } = window.NewsUI || {};
    const d = document.getElementById('currentDate');
    if(d) d.textContent = new Date().toLocaleDateString('hi-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

    const ticker = document.getElementById('breakingTicker');
    if(ticker){
      const items = NewsStorage.getBreaking();
      ticker.textContent = items.length ? ' • ' + items.join(' • ') : 'इस समय कोई ब्रेकिंग अपडेट उपलब्ध नहीं है';
    }

    const form = document.getElementById('globalSearchForm');
    if(form){
      form.addEventListener('submit',e=>{
        e.preventDefault();
        const q = (document.getElementById('globalSearchInput')?.value || '').trim();
        location.href = `search.html?q=${encodeURIComponent(q)}`;
      });
    }

    const mb = document.getElementById('mobileMenuBtn'), nav = document.getElementById('siteNav');
    if(mb && nav){
      mb.addEventListener('click',()=>{
        const open = nav.classList.toggle('open');
        mb.setAttribute('aria-expanded', String(open));
      });
    }

    const p = location.pathname.split('/').pop() || 'index.html';
    $$('.nav a').forEach(a=>{
      const href = a.getAttribute('href') || '';
      if((p==='index.html' && href==='index.html') || (p!=='index.html' && href.startsWith(p))) a.classList.add('active');
    });

    const contactForm = document.getElementById('contactForm');
    if(contactForm){
      contactForm.addEventListener('submit',e=>{
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        const err = document.getElementById('contactError');
        if(!name || !email || !/^[^@]+@[^@]+\.[^@]+$/.test(email) || !/^\d{10}$/.test(phone) || !subject || message.length<10){
          err.textContent='कृपया सभी फ़ील्ड सही तरीके से भरें (10 अंकों का फोन और विस्तृत संदेश)।'; return;
        }
        err.textContent='';
        const mailto = `mailto:editor@the90inews.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`नाम: ${name}\nईमेल: ${email}\nफोन: ${phone}\n\n${message}`)}`;
        location.href = mailto;
      });
    }
  }

  function renderHome(){
    const hero = document.getElementById('heroFeatured');
    if(!hero) return;
    const { card, listItem, articleUrl, sanitize, formatDate, safeUrl } = NewsUI;
    const articles = [...NewsStorage.getArticles()].sort((a,b)=>new Date(b.date)-new Date(a.date));
    const featured = articles.find(a=>a.featured) || articles[0];
    if(!featured){ hero.innerHTML='<div class="empty">कोई खबर उपलब्ध नहीं है।</div>'; return; }
    hero.innerHTML = `<img src="${safeUrl(featured.image)}" alt="${sanitize(featured.title)}" loading="lazy" onerror="this.src='assets/images/placeholder.svg'"><div class="card-body"><span class="badge">${sanitize(featured.category)}</span><h2><a href="${articleUrl(featured)}">${sanitize(featured.title)}</a></h2><p>${sanitize(featured.summary)}</p><div class="meta"><span>${sanitize(featured.author)}</span><span>${formatDate(featured.date)} ${sanitize(featured.time)}</span></div></div>`;

    const topStories = document.getElementById('topStories');
    topStories.innerHTML = articles.slice(1,7).map(listItem).join('') || '<div class="empty">टॉप स्टोरी उपलब्ध नहीं</div>';

    const latest = document.getElementById('latestNews');
    latest.innerHTML = articles.slice(0,9).map(card).join('');

    const desired = ['बिहार','देश','राजनीति','शिक्षा','रोजगार','क्राइम','खेल','मनोरंजन','व्यापार','टेक्नोलॉजी','विश्व'];
    const sectionWrap = document.getElementById('categorySections');
    sectionWrap.innerHTML = desired.map(cat=>{
      const list = articles.filter(a=>a.category===cat).slice(0,4);
      if(!list.length) return '';
      return `<section class="section"><div class="section-head"><h2>${cat}</h2><a href="category.html?cat=${encodeURIComponent(cat)}">और पढ़ें</a></div><div class="grid grid-3">${list.map(card).join('')}</div></section>`;
    }).join('') || '<div class="empty">कैटेगरी सामग्री उपलब्ध नहीं।</div>';
  }

  document.addEventListener('DOMContentLoaded', ()=>{ setupGlobal(); renderHome(); });
})();
