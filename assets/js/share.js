
(function(){
  function url(article){ return `${location.origin}${location.pathname}?id=${article.id}`; }
  function text(article){ return `${article.title} - THE 90I NEWS`; }

  const share = {
    render(article){
      const holder = document.getElementById('shareButtons');
      if(!holder) return;
      const link = url(article); const msg = text(article);
      holder.innerHTML = `
        <a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg+' '+link)}">WhatsApp</a>
        <a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}">Facebook</a>
        <a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}&url=${encodeURIComponent(link)}">X/Twitter</a>
        <a target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(msg)}">Telegram</a>
        <button type="button" id="copyLinkBtn">Copy Link</button>
        <button type="button" id="nativeShareBtn">Share</button>`;
      const copyBtn = document.getElementById('copyLinkBtn');
      copyBtn.addEventListener('click', async ()=>{
        try{ await navigator.clipboard.writeText(link); NewsUI.showToast('लिंक कॉपी हो गया'); }
        catch{ NewsUI.showToast('कॉपी असफल, कृपया मैन्युअली कॉपी करें'); }
      });
      const nBtn = document.getElementById('nativeShareBtn');
      if(navigator.share){ nBtn.addEventListener('click',()=>navigator.share({title:msg,text:article.summary,url:link}).catch(()=>{})); }
      else { nBtn.disabled=true; nBtn.title='Web Share API उपलब्ध नहीं'; }
    }
  };
  window.NewsShare = share;
})();
