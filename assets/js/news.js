
(function(){
  const categoryMeta = {
    'देश':'राष्ट्रीय मुद्दे, नीति और जमीनी रिपोर्ट।', 'राज्य':'राज्यों से प्रमुख खबरें और प्रशासनिक अपडेट।',
    'बिहार':'बिहार की राजनीति, शिक्षा, रोजगार और स्थानीय रिपोर्ट।', 'राजनीति':'सरकार, संसद और राजनीतिक विश्लेषण।',
    'शिक्षा':'स्कूल, कॉलेज, परीक्षा और नीति से जुड़ी खबरें।', 'रोजगार':'सरकारी-निजी नौकरियों, भर्ती और करियर अपडेट।',
    'क्राइम':'अपराध, सुरक्षा और जांच से जुड़ी खबरें।', 'व्यापार':'अर्थव्यवस्था, बाजार और उद्योग रिपोर्ट।',
    'खेल':'क्रिकेट, एथलेटिक्स और अन्य खेल समाचार।', 'मनोरंजन':'फिल्म, ओटीटी और सेलेब्रिटी अपडेट।',
    'लाइफस्टाइल':'स्वास्थ्य, जीवनशैली और सामाजिक ट्रेंड।', 'टेक्नोलॉजी':'डिजिटल, स्टार्टअप और नवाचार।',
    'विश्व':'अंतरराष्ट्रीय राजनीति, अर्थव्यवस्था और वैश्विक घटनाएं।', 'ई-पेपर':'डिजिटल समाचार पत्र संस्करण।'
  };

  const $ = (s,root=document)=>root.querySelector(s);
  const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));

  function formatDate(d){
    try{return new Date(d).toLocaleDateString('hi-IN',{day:'numeric',month:'long',year:'numeric'});}catch{return d;}
  }
  function sanitize(text=''){
    return String(text).replace(/[&<>"']/g, (ch)=>({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[ch]));
  }
  function safeUrl(url=''){
    const value = String(url || '').trim();
    if (!value) return 'assets/images/placeholder.svg';
    if (/["'<>]/.test(value)) return 'assets/images/placeholder.svg';
    if (/^javascript:/i.test(value)) return 'assets/images/placeholder.svg';
    return value;
  }
  function articleUrl(a){ return `article.html?id=${encodeURIComponent(a.id)}`; }

  function card(article){
    return `<article class="card"><img src="${safeUrl(article.image)}" loading="lazy" alt="${sanitize(article.title)}" onerror="this.src='assets/images/placeholder.svg'">
    <div class="card-body"><span class="badge">${sanitize(article.category)}</span><h3><a href="${articleUrl(article)}">${sanitize(article.title)}</a></h3><p>${sanitize(article.summary)}</p><div class="meta"><span>${formatDate(article.date)}</span><span>${sanitize(article.time||'')}</span></div></div></article>`;
  }
  function listItem(article){
    return `<a class="list-item" href="${articleUrl(article)}"><img src="${safeUrl(article.image)}" alt="${sanitize(article.title)}" loading="lazy" onerror="this.src='assets/images/placeholder.svg'"><div><strong>${sanitize(article.title)}</strong><div class="meta">${formatDate(article.date)}</div></div></a>`;
  }
  function showToast(msg){
    const el = $('#toast'); if(!el) return;
    el.textContent = msg; el.classList.add('show');
    setTimeout(()=>el.classList.remove('show'),2200);
  }
  function getQuery(name){ return new URLSearchParams(location.search).get(name) || ''; }

  window.NewsUI = { $, $$, formatDate, sanitize, safeUrl, articleUrl, card, listItem, showToast, getQuery, categoryMeta };
})();
