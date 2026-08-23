
(function(){
  function apply(theme){
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if(btn) btn.textContent = theme==='dark' ? '☀️' : '🌙';
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    if(!window.NewsStorage) return;
    const t = NewsStorage.getTheme();
    apply(t);
    const btn = document.getElementById('themeToggle');
    if(btn){
      btn.addEventListener('click', ()=>{
        const n = (NewsStorage.getTheme()==='dark') ? 'light':'dark';
        NewsStorage.setTheme(n); apply(n);
      });
    }
  });
})();
