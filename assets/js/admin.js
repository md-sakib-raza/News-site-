
(function(){
  const CRED = {username:'mdsakibraza.066@gmail.com', password:'changeme1238'};
  function needAuth(){
    const page = location.pathname.split('/').pop();
    const publicPages = ['login.html','index.html'];
    if(publicPages.includes(page)) return;
    const s = NewsStorage.getSession();
    if(!s || !s.loggedIn) location.href='login.html';
  }
  function toast(msg){ const t=document.getElementById('toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }
  function setNavActive(){
    const p=location.pathname.split('/').pop();
    document.querySelectorAll('.admin-sidebar a').forEach(a=>{ if(a.getAttribute('href')===p) a.classList.add('active'); });
  }
  function bindLogout(){
    const b=document.getElementById('logoutBtn'); if(!b) return;
    b.addEventListener('click',()=>{NewsStorage.clearSession(); location.href='login.html';});
  }
  function bindLogin(){
    const form = document.getElementById('adminLoginForm');
    if(!form) return;
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const u=document.getElementById('username').value.trim();
      const p=document.getElementById('password').value.trim();
      const err=document.getElementById('loginError');
      if(u===CRED.username && p===CRED.password){
        NewsStorage.setSession({loggedIn:true, username:u, at:Date.now()});
        location.href='dashboard.html';
      } else err.textContent='अमान्य लॉगिन विवरण।';
    });
  }

  function renderDashboard(){
    const target = document.getElementById('dashboardStats');
    if(!target) return;
    const articles = NewsStorage.getArticles();
    const breaking = articles.filter(a=>a.breaking).length;
    const featured = articles.filter(a=>a.featured).length;
    const gallery = NewsStorage.getGallery().length;
    const videos = NewsStorage.getVideos().length;
    const epapers = NewsStorage.getEpapers().length;
    const cats = new Set(articles.map(a=>a.category)).size;
    const stats = [
      ['Total Articles',articles.length],['Breaking News',breaking],['Featured Articles',featured],['Gallery Images',gallery],['Videos',videos],['E-Papers',epapers],['Categories',cats]
    ];
    target.innerHTML = stats.map(([k,v])=>`<article class="stat"><h3>${k}</h3><p style="font-size:1.8rem;margin:.2rem 0">${v}</p></article>`).join('');
    const categoryStats = document.getElementById('categoryStats');
    const counts = articles.reduce((acc,a)=>{acc[a.category]=(acc[a.category]||0)+1;return acc;},{});
    categoryStats.innerHTML = Object.entries(counts).map(([k,v])=>`<p><strong>${k}</strong>: ${v}</p>`).join('');
  }

  function setCategoryOptions(){
    const sel = document.getElementById('newsCategory');
    if(!sel) return;
    const cats = Object.keys(NewsUI.categoryMeta).filter(c=>c!=='ई-पेपर');
    sel.innerHTML = cats.map(c=>`<option value="${c}">${c}</option>`).join('');
  }

  async function imageToId(file, maxMB=8){
    if(!file) return null;
    if(file.size > maxMB*1024*1024) throw new Error(`फ़ाइल बहुत बड़ी है (${maxMB}MB सीमा)`);
    return await NewsStorage.saveFile(file, 'image');
  }

  function renderNewsTable(){
    const table = document.getElementById('newsTable'); if(!table) return;
    const list = [...NewsStorage.getArticles()].sort((a,b)=>Number(b.id)-Number(a.id));
    table.innerHTML = `<tr><th>ID</th><th>शीर्षक</th><th>कैटेगरी</th><th>तारीख</th><th>Actions</th></tr>` + list.map(a=>`<tr><td>${a.id}</td><td>${NewsUI.sanitize(a.title)}</td><td>${NewsUI.sanitize(a.category)}</td><td>${a.date}</td><td><button class="btn" data-edit="${a.id}">Edit</button> <button class="btn" data-del="${a.id}">Delete</button></td></tr>`).join('');
  }

  function htmlToText(html=''){
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(html), 'text/html');
    return (doc.body && doc.body.textContent ? doc.body.textContent : '').trim();
  }

  function loadNewsToForm(article){
    document.getElementById('newsId').value = article.id;
    document.getElementById('newsTitle').value = article.title;
    document.getElementById('newsCategory').value = article.category;
    document.getElementById('newsSummary').value = article.summary;
    document.getElementById('newsAuthor').value = article.author;
    document.getElementById('newsDate').value = article.date;
    document.getElementById('newsTime').value = article.time;
    document.getElementById('newsTags').value = (article.tags||[]).join(',');
    document.getElementById('newsContent').value = htmlToText(article.content);
    document.getElementById('newsFeatured').checked = !!article.featured;
    document.getElementById('newsBreaking').checked = !!article.breaking;
  }

  function resetNewsForm(){ document.getElementById('newsForm')?.reset(); document.getElementById('newsId').value=''; }

  function bindNewsEditor(){
    const form = document.getElementById('newsForm');
    if(!form) return;
    setCategoryOptions(); renderNewsTable(); renderGalleryTable(); renderVideoTable();

    form.addEventListener('submit', async e=>{
      e.preventDefault();
      const idVal = document.getElementById('newsId').value;
      const title = document.getElementById('newsTitle').value.trim();
      const category = document.getElementById('newsCategory').value;
      const summary = document.getElementById('newsSummary').value.trim();
      const author = document.getElementById('newsAuthor').value.trim();
      const date = document.getElementById('newsDate').value;
      const time = document.getElementById('newsTime').value;
      const tags = document.getElementById('newsTags').value.split(',').map(x=>x.trim()).filter(Boolean);
      const contentText = document.getElementById('newsContent').value.trim();
      const featured = document.getElementById('newsFeatured').checked;
      const breaking = document.getElementById('newsBreaking').checked;
      if(!title || !category || !summary || !author || !date || !time || contentText.length < 80){ toast('कृपया सभी फ़ील्ड मान्य रूप से भरें।'); return; }

      const paragraphs = contentText.split(/\n+/).map(p=>p.trim()).filter(Boolean).map(p=>`<p>${NewsUI.sanitize(p)}</p>`).join('');
      const imageFile = document.getElementById('newsImage').files[0];
      let list = NewsStorage.getArticles();
      const nowId = idVal ? Number(idVal) : NewsStorage.nextId(list);
      let existing = list.find(a=>Number(a.id)===nowId);
      let imageId = existing?.imageId || null;
      let image = existing?.image || 'assets/images/placeholder.svg';
      try{
        if(imageFile){ imageId = await imageToId(imageFile,6); image = 'assets/images/placeholder.svg'; }
      }catch(err){ toast(err.message); return; }

      const article = {
        id: nowId, title, slug: title.toLowerCase().replace(/[^\w\u0900-\u097F]+/g,'-'), category, image, imageId,
        summary, content: paragraphs, author, date, time, featured, breaking,
        views: existing?.views || 0, tags
      };
      if(existing) list = list.map(a=>Number(a.id)===nowId ? article : a); else list.push(article);
      NewsStorage.setArticles(list);
      NewsStorage.setBreaking(list.filter(a=>a.breaking).slice(0,8).map(a=>a.title));
      toast(idVal ? 'खबर अपडेट हुई' : 'खबर जोड़ी गई');
      resetNewsForm(); renderNewsTable();
    });

    document.getElementById('newsResetBtn').addEventListener('click', resetNewsForm);
    document.getElementById('newsPreviewBtn').addEventListener('click', ()=>{
      const content = document.getElementById('newsContent').value.trim();
      if(!content){ toast('प्रिव्यू के लिए कंटेंट दर्ज करें'); return; }
      document.getElementById('previewContent').innerHTML = content.split(/\n+/).map(p=>`<p>${NewsUI.sanitize(p)}</p>`).join('');
      document.getElementById('previewModal').classList.add('active');
    });
    document.getElementById('previewClose').addEventListener('click',()=>document.getElementById('previewModal').classList.remove('active'));

    document.getElementById('newsTable').addEventListener('click',e=>{
      const edit = e.target.closest('button[data-edit]');
      const del = e.target.closest('button[data-del]');
      let list = NewsStorage.getArticles();
      if(edit){ const item=list.find(a=>Number(a.id)===Number(edit.dataset.edit)); if(item) loadNewsToForm(item); }
      if(del){
        if(!confirm('क्या आप इस खबर को हटाना चाहते हैं?')) return;
        list = list.filter(a=>Number(a.id)!==Number(del.dataset.del));
        NewsStorage.setArticles(list);
        NewsStorage.setBreaking(list.filter(a=>a.breaking).slice(0,8).map(a=>a.title));
        renderNewsTable(); toast('खबर हटाई गई');
      }
    });

    bindGalleryManager();
    bindVideoManager();
  }

  function renderGalleryTable(){
    const t=document.getElementById('galleryTable'); if(!t) return;
    const list = NewsStorage.getGallery();
    t.innerHTML = '<tr><th>ID</th><th>शीर्षक</th><th>कैटेगरी</th><th>तारीख</th><th>Actions</th></tr>'+list.map(g=>`<tr><td>${g.id}</td><td>${NewsUI.sanitize(g.title)}</td><td>${NewsUI.sanitize(g.category)}</td><td>${g.date}</td><td><button class="btn" data-gedit="${g.id}">Edit</button> <button class="btn" data-gdel="${g.id}">Delete</button></td></tr>`).join('');
  }
  function bindGalleryManager(){
    const f=document.getElementById('galleryForm'); if(!f) return;
    f.addEventListener('submit', async e=>{
      e.preventDefault();
      const idv=document.getElementById('galleryId').value;
      const title=document.getElementById('galleryTitle').value.trim();
      const category=document.getElementById('galleryCategory').value.trim();
      const date=document.getElementById('galleryDate').value;
      if(!title||!category||!date){toast('गैलरी फ़ील्ड अपूर्ण हैं');return;}
      let list=NewsStorage.getGallery();
      const id=idv?Number(idv):NewsStorage.nextId(list);
      const exists=list.find(x=>Number(x.id)===id);
      let imageId=exists?.imageId||null; let image=exists?.image||'assets/images/placeholder.svg';
      const file=document.getElementById('galleryImage').files[0];
      if(file){
        try{ imageId=await imageToId(file,8); image='assets/images/placeholder.svg'; }
        catch(err){ toast(err.message); return; }
      }
      const item={id,title,category,date,image,imageId};
      if(exists) list=list.map(x=>Number(x.id)===id?item:x); else list.push(item);
      NewsStorage.setGallery(list); toast(idv?'गैलरी अपडेट':'गैलरी जोड़ी गई'); f.reset(); document.getElementById('galleryId').value=''; renderGalleryTable();
    });
    document.getElementById('galleryTable').addEventListener('click',e=>{
      const ed=e.target.closest('button[data-gedit]'); const dl=e.target.closest('button[data-gdel]');
      let list=NewsStorage.getGallery();
      if(ed){
        const x=list.find(i=>Number(i.id)===Number(ed.dataset.gedit)); if(!x) return;
        document.getElementById('galleryId').value=x.id; document.getElementById('galleryTitle').value=x.title; document.getElementById('galleryCategory').value=x.category; document.getElementById('galleryDate').value=x.date;
      }
      if(dl){
        if(!confirm('इस गैलरी आइटम को हटाएं?')) return;
        list=list.filter(i=>Number(i.id)!==Number(dl.dataset.gdel));
        NewsStorage.setGallery(list); renderGalleryTable(); toast('गैलरी हटाई गई');
      }
    });
  }

  function renderVideoTable(){
    const t=document.getElementById('videoTable'); if(!t) return;
    const list=NewsStorage.getVideos();
    t.innerHTML='<tr><th>ID</th><th>शीर्षक</th><th>कैटेगरी</th><th>URL</th><th>Actions</th></tr>'+list.map(v=>`<tr><td>${v.id}</td><td>${NewsUI.sanitize(v.title)}</td><td>${NewsUI.sanitize(v.category)}</td><td>${NewsUI.sanitize(v.url)}</td><td><button class="btn" data-vedit="${v.id}">Edit</button> <button class="btn" data-vdel="${v.id}">Delete</button></td></tr>`).join('');
  }
  function bindVideoManager(){
    const f=document.getElementById('videoForm'); if(!f) return;
    f.addEventListener('submit',e=>{
      e.preventDefault();
      const idv=document.getElementById('videoId').value;
      const title=document.getElementById('videoTitle').value.trim();
      const category=document.getElementById('videoCategory').value.trim();
      const url=document.getElementById('videoUrl').value.trim();
      const date=document.getElementById('videoDate').value;
      if(!title||!category||!url||!date){toast('वीडियो फ़ील्ड अपूर्ण हैं');return;}
      if(!NewsStorage.isValidYouTube(url)){toast('अमान्य YouTube URL');return;}
      const vid = NewsStorage.getYouTubeId(url); if(!vid){toast('वीडियो ID अमान्य');return;}
      const thumb = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
      let list=NewsStorage.getVideos();
      const id=idv?Number(idv):NewsStorage.nextId(list);
      const item={id,title,category,thumbnail:thumb,date,url};
      const exists=list.find(x=>Number(x.id)===id);
      if(exists) list=list.map(x=>Number(x.id)===id?item:x); else list.push(item);
      NewsStorage.setVideos(list); f.reset(); document.getElementById('videoId').value=''; renderVideoTable(); toast('वीडियो सेव हुआ');
    });
    document.getElementById('videoTable').addEventListener('click',e=>{
      const ed=e.target.closest('button[data-vedit]'); const dl=e.target.closest('button[data-vdel]');
      let list=NewsStorage.getVideos();
      if(ed){
        const x=list.find(i=>Number(i.id)===Number(ed.dataset.vedit)); if(!x) return;
        document.getElementById('videoId').value=x.id; document.getElementById('videoTitle').value=x.title; document.getElementById('videoCategory').value=x.category; document.getElementById('videoUrl').value=x.url; document.getElementById('videoDate').value=x.date;
      }
      if(dl){
        if(!confirm('इस वीडियो को हटाएं?')) return;
        list=list.filter(i=>Number(i.id)!==Number(dl.dataset.vdel));
        NewsStorage.setVideos(list); renderVideoTable(); toast('वीडियो हटाया गया');
      }
    });
  }

  function renderEpaperTable(){
    const t=document.getElementById('epaperTable'); if(!t) return;
    const list=NewsStorage.getEpapers();
    t.innerHTML='<tr><th>ID</th><th>एडिशन</th><th>तारीख</th><th>Current</th><th>Actions</th></tr>'+list.map(e=>`<tr><td>${e.id}</td><td>${NewsUI.sanitize(e.name)}</td><td>${e.date}</td><td>${e.current?'हाँ':'नहीं'}</td><td><button class="btn" data-eedit="${e.id}">Edit</button> <button class="btn" data-eset="${e.id}">Set Current</button> <button class="btn" data-edel="${e.id}">Delete</button></td></tr>`).join('');
  }
  function bindEpaperManager(){
    const f=document.getElementById('epaperForm'); if(!f) return;
    renderEpaperTable();
    f.addEventListener('submit', async e=>{
      e.preventDefault();
      const idv=document.getElementById('epaperId').value;
      const name=document.getElementById('epaperName').value.trim();
      const date=document.getElementById('epaperDate').value;
      const current=document.getElementById('epaperCurrent').checked;
      if(!name||!date){toast('एडिशन नाम और तारीख आवश्यक हैं');return;}
      let list=NewsStorage.getEpapers();
      const id=idv?Number(idv):NewsStorage.nextId(list);
      const exists=list.find(x=>Number(x.id)===id);
      let pdfId=exists?.pdfId||null; let pdfUrl=exists?.pdfUrl||'';
      const pdf=document.getElementById('epaperPdf').files[0];
      if(pdf){
        if(pdf.type!=='application/pdf'){toast('कृपया वैध PDF चुनें');return;}
        if(pdf.size>25*1024*1024){toast('PDF बहुत बड़ा है (25MB सीमा)');return;}
        try{pdfId=await NewsStorage.saveFile(pdf,'pdf'); pdfUrl='';}
        catch(err){toast('PDF सेव नहीं हो पाया: '+err.message); return;}
      }
      let item={id,name,date,pdfUrl,pdfId,current};
      if(current) list=list.map(x=>({...x,current:false}));
      if(exists) list=list.map(x=>Number(x.id)===id?item:x); else list.push(item);
      NewsStorage.setEpapers(list);
      f.reset(); document.getElementById('epaperId').value=''; renderEpaperTable(); toast('एडिशन सेव हुआ');
    });

    document.getElementById('epaperTable').addEventListener('click',e=>{
      let list=NewsStorage.getEpapers();
      const ed=e.target.closest('button[data-eedit]');
      const set=e.target.closest('button[data-eset]');
      const dl=e.target.closest('button[data-edel]');
      if(ed){
        const x=list.find(i=>Number(i.id)===Number(ed.dataset.eedit)); if(!x) return;
        document.getElementById('epaperId').value=x.id; document.getElementById('epaperName').value=x.name; document.getElementById('epaperDate').value=x.date; document.getElementById('epaperCurrent').checked=x.current;
      }
      if(set){
        const id=Number(set.dataset.eset);
        list=list.map(x=>({...x,current:Number(x.id)===id}));
        NewsStorage.setEpapers(list); renderEpaperTable(); toast('Current edition सेट हुआ');
      }
      if(dl){
        if(!confirm('एडिशन हटाएं?')) return;
        list=list.filter(i=>Number(i.id)!==Number(dl.dataset.edel));
        NewsStorage.setEpapers(list); renderEpaperTable(); toast('एडिशन हटाया गया');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    if(window.NewsStorage) NewsStorage.init();
    bindLogin();
    if(!window.NewsStorage) return;
    needAuth();
    setNavActive();
    bindLogout();
    renderDashboard();
    bindNewsEditor();
    bindEpaperManager();
  });
})();
