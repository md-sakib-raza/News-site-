
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    const title = document.getElementById('categoryTitle');
    if(!title) return;
    const cat = (NewsUI.getQuery('cat') || '').trim();
    const desc = document.getElementById('categoryDescription');
    const listEl = document.getElementById('categoryList');
    const latestEl = document.getElementById('categoryLatest');
    const loadMoreBtn = document.getElementById('loadMoreCategory');

    const all = [...NewsStorage.getArticles()].sort((a,b)=>new Date(b.date)-new Date(a.date));
    const filtered = all.filter(a=>a.category===cat);
    const valid = !!NewsUI.categoryMeta[cat] || filtered.length;
    title.textContent = valid ? `${cat} न्यूज़` : 'अमान्य कैटेगरी';
    desc.textContent = valid ? (NewsUI.categoryMeta[cat] || 'चयनित कैटेगरी की खबरें।') : 'कृपया वैध कैटेगरी चुनें।';

    let shown = 0;
    function renderMore(){
      const chunk = filtered.slice(shown, shown+6);
      shown += chunk.length;
      if(!shown && !chunk.length){
        listEl.innerHTML = '<div class="empty">इस कैटेगरी में अभी कोई खबर उपलब्ध नहीं है।</div>';
      } else {
        listEl.insertAdjacentHTML('beforeend', chunk.map(NewsUI.card).join(''));
      }
      if(shown >= filtered.length) loadMoreBtn.classList.add('hidden');
    }

    if(valid) renderMore(); else { loadMoreBtn.classList.add('hidden'); listEl.innerHTML='<div class="empty">कैटेगरी नहीं मिली।</div>'; }
    loadMoreBtn.addEventListener('click', renderMore);
    latestEl.innerHTML = all.slice(0,8).map(NewsUI.listItem).join('');
  });
})();
