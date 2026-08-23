
(function(){
  document.addEventListener('DOMContentLoaded', async ()=>{
    const grid = document.getElementById('galleryGrid');
    if(!grid) return;
    const filter = document.getElementById('galleryFilter');
    const lb = document.getElementById('galleryLightbox');
    const lbImg = document.getElementById('lbImage');
    const lbCaption = document.getElementById('lbCaption');
    const items = NewsStorage.getGallery();

    const cats = ['सभी',...new Set(items.map(i=>i.category))];
    filter.innerHTML = cats.map(c=>`<option value="${c}">${c}</option>`).join('');
    let view = items, current = 0;

    async function resolveImage(item){ return await NewsStorage.resolveMedia(item.image, item.imageId); }

    async function render(){
      const selected = filter.value;
      view = selected==='सभी' ? items : items.filter(i=>i.category===selected);
      if(!view.length){ grid.innerHTML='<div class="empty">इस फिल्टर में कोई तस्वीर उपलब्ध नहीं।</div>'; return; }
      const html = await Promise.all(view.map(async (g,idx)=>`<figure class="gallery-item" data-idx="${idx}"><img src="${await resolveImage(g)}" alt="${NewsUI.sanitize(g.title)}" loading="lazy" onerror="this.src='assets/images/placeholder.svg'"><figcaption>${NewsUI.sanitize(g.title)} | ${NewsUI.sanitize(g.category)}</figcaption></figure>`));
      grid.innerHTML = html.join('');
    }

    function open(idx){
      current = idx;
      const item = view[current];
      if(!item) return;
      NewsStorage.resolveMedia(item.image, item.imageId).then(src=>{lbImg.src=src;});
      lbCaption.textContent = `${item.title} (${item.date})`;
      lb.classList.add('active');
    }
    function move(step){ if(!view.length) return; current=(current+step+view.length)%view.length; open(current); }

    filter.addEventListener('change', render);
    grid.addEventListener('click',e=>{ const fig=e.target.closest('.gallery-item'); if(fig) open(Number(fig.dataset.idx)); });
    document.getElementById('lbClose').addEventListener('click',()=>lb.classList.remove('active'));
    document.getElementById('lbPrev').addEventListener('click',()=>move(-1));
    document.getElementById('lbNext').addEventListener('click',()=>move(1));
    document.addEventListener('keydown',e=>{
      if(!lb.classList.contains('active')) return;
      if(e.key==='Escape') lb.classList.remove('active');
      if(e.key==='ArrowLeft') move(-1);
      if(e.key==='ArrowRight') move(1);
    });
    await render();
  });
})();
