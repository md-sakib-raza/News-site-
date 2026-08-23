
(function(){
  function applyStructuredData(article){
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context':'https://schema.org','@type':'NewsArticle',headline:article.title,description:article.summary,
      image:[article.image],author:{'@type':'Person',name:article.author},datePublished:`${article.date}T${article.time || '00:00'}:00+05:30`,
      publisher:{'@type':'NewsMediaOrganization',name:'THE 90I NEWS',logo:{'@type':'ImageObject',url:'https://the90inews.netlify.app/assets/images/logo.svg'}},
      mainEntityOfPage:`https://the90inews.netlify.app/article.html?id=${article.id}`
    });
    document.head.appendChild(script);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const wrap = document.getElementById('articleWrapper');
    if(!wrap) return;
    const id = Number(NewsUI.getQuery('id'));
    const all = NewsStorage.getArticles();
    const idx = all.findIndex(a=>Number(a.id)===id);
    if(idx===-1){
      wrap.innerHTML = '<section class="article-content"><h1>खबर नहीं मिली</h1><p>यह लेख उपलब्ध नहीं है या हटा दिया गया है।</p><a class="btn btn-primary" href="index.html">होम पर जाएं</a></section>';
      return;
    }
    all[idx].views = Number(all[idx].views||0)+1;
    NewsStorage.setArticles(all);
    const article = all[idx];
    applyStructuredData(article);

    const related = all.filter(a=>a.category===article.category && a.id!==article.id).slice(0,4);
    const latest = [...all].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,6);

    wrap.innerHTML = `<article class="article-content">
      <nav class="muted" aria-label="Breadcrumb"><a href="index.html">होम</a> / <a href="category.html?cat=${encodeURIComponent(article.category)}">${NewsUI.sanitize(article.category)}</a> / <span>${NewsUI.sanitize(article.title)}</span></nav>
      <span class="badge">${NewsUI.sanitize(article.category)}</span>
      <h1>${NewsUI.sanitize(article.title)}</h1>
      <p class="summary">${NewsUI.sanitize(article.summary)}</p>
      <img src="${article.image || 'assets/images/placeholder.svg'}" alt="${NewsUI.sanitize(article.title)}" onerror="this.src='assets/images/placeholder.svg'">
      <div class="meta"><span>लेखक: ${NewsUI.sanitize(article.author)}</span><span>${NewsUI.formatDate(article.date)} | ${NewsUI.sanitize(article.time)}</span><span>देखा गया: ${Number(article.views||0)}</span></div>
      <div class="share" id="shareButtons"></div>
      <div class="article-body">${article.content}</div>
      <h3>टैग</h3><div class="tags">${(article.tags||[]).map(t=>`<a class="chip" href="search.html?q=${encodeURIComponent(t)}">#${NewsUI.sanitize(t)}</a>`).join('')}</div>
    </article>
    <aside class="sidebar"><section class="form-card"><h2>संबंधित खबरें</h2>${related.length?related.map(NewsUI.listItem).join(''):'<p class="muted">संबंधित खबर उपलब्ध नहीं।</p>'}</section><section class="form-card"><h2>लेटेस्ट खबरें</h2>${latest.map(NewsUI.listItem).join('')}</section></aside>`;

    if(window.NewsShare) window.NewsShare.render(article);
  });
})();
