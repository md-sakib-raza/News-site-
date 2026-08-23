
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    const grid = document.getElementById('videoGrid');
    if(!grid) return;
    const filter = document.getElementById('videoFilter');
    const modal = document.getElementById('videoModal');
    const embed = document.getElementById('videoEmbed');
    const items = NewsStorage.getVideos();
    const cats = ['सभी',...new Set(items.map(i=>i.category))];
    filter.innerHTML = cats.map(c=>`<option value="${c}">${c}</option>`).join('');

    function render(){
      const selected = filter.value;
      const list = selected==='सभी' ? items : items.filter(i=>i.category===selected);
      if(!list.length){grid.innerHTML='<div class="empty">कोई वीडियो उपलब्ध नहीं।</div>';return;}
      grid.innerHTML = list.map(v=>`<article class="card"><img src="${v.thumbnail}" alt="${NewsUI.sanitize(v.title)}" loading="lazy" onerror="this.src='assets/images/placeholder.svg'"><div class="card-body"><span class="badge">${NewsUI.sanitize(v.category)}</span><h3>${NewsUI.sanitize(v.title)}</h3><div class="meta">${NewsUI.formatDate(v.date)}</div><button class="btn" data-url="${v.url}">देखें</button></div></article>`).join('');
    }
    function open(url){
      if(!NewsStorage.isValidYouTube(url)){ NewsUI.showToast('अमान्य YouTube लिंक'); return; }
      const id = NewsStorage.getYouTubeId(url);
      if(!id){ NewsUI.showToast('वीडियो पहचान नहीं मिली'); return; }
      embed.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      modal.classList.add('active');
    }
    grid.addEventListener('click',e=>{ const b=e.target.closest('button[data-url]'); if(b) open(b.dataset.url); });
    filter.addEventListener('change',render);
    document.getElementById('videoClose').addEventListener('click',()=>{modal.classList.remove('active');embed.innerHTML='';});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('active')){modal.classList.remove('active');embed.innerHTML='';}});
    render();
  });
})();
