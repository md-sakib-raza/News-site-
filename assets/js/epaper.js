
(function(){
  document.addEventListener('DOMContentLoaded', async ()=>{
    const current = document.getElementById('currentEdition');
    if(!current) return;
    const viewer = document.getElementById('pdfViewerWrap');
    const archive = document.getElementById('editionArchive');

    async function resolvePdf(item){
      if(item.pdfId){
        try{const blob=await NewsStorage.getFileBlob(item.pdfId); if(blob && blob.type==='application/pdf') return URL.createObjectURL(blob);}catch(e){console.warn(e);}
      }
      return item.pdfUrl;
    }

    async function draw(target){
      const url = await resolvePdf(target);
      if(!url){ viewer.innerHTML='<div class="empty">PDF उपलब्ध नहीं है।</div>'; return; }
      current.innerHTML = `<h2>${NewsUI.sanitize(target.name)}</h2><p class="muted">तारीख: ${NewsUI.formatDate(target.date)}</p><a class="btn" href="${url}" download>PDF डाउनलोड</a>`;
      viewer.innerHTML = `<iframe title="ई-पेपर व्यूअर" src="${url}" style="width:100%;height:70vh;border:1px solid var(--border);border-radius:10px"></iframe>`;
    }

    const list = [...NewsStorage.getEpapers()].sort((a,b)=>new Date(b.date)-new Date(a.date));
    if(!list.length){current.innerHTML='<div class="empty">कोई ई-पेपर उपलब्ध नहीं।</div>'; return;}
    const cur = list.find(x=>x.current) || list[0];
    await draw(cur);

    archive.innerHTML = list.map(x=>`<button class="btn" data-id="${x.id}">${NewsUI.formatDate(x.date)} | ${NewsUI.sanitize(x.name)}</button>`).join('');
    archive.addEventListener('click', async e=>{
      const b=e.target.closest('button[data-id]');
      if(!b) return;
      const item = list.find(x=>Number(x.id)===Number(b.dataset.id));
      if(item) await draw(item);
    });
  });
})();
