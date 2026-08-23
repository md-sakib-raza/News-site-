
(function(){
  document.addEventListener('DOMContentLoaded', ()=>{
    const summary = document.getElementById('searchSummary');
    const results = document.getElementById('searchResults');
    if(!summary || !results) return;
    const q = (NewsUI.getQuery('q') || '').trim().toLowerCase();
    if(!q){
      summary.textContent = 'कृपया खोज शब्द दर्ज करें।';
      results.innerHTML='<div class="empty">खोज शुरू करने के लिए ऊपर सर्च बॉक्स का उपयोग करें।</div>';
      return;
    }
    const matches = NewsStorage.getArticles().filter(a=>{
      const hay = [a.title,a.summary,a.content,a.category,(a.tags||[]).join(' ')].join(' ').toLowerCase();
      return hay.includes(q);
    });
    summary.textContent = `"${q}" के लिए ${matches.length} परिणाम मिले।`;
    results.innerHTML = matches.length ? matches.map(NewsUI.card).join('') : '<div class="empty">कोई परिणाम नहीं मिला। अलग शब्द से खोजें।</div>';
  });
})();
