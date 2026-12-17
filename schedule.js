/* RAM&A 2026 — interactive schedule. Reads window.RAMA_DATA (schedule-data.js). */
(function(){
var D=window.RAMA_DATA; if(!D) return;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function tm(h){var p=h.split(':');return (+p[0])*60+(+p[1]);}
function fmt(m){return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2);}
function slots(b){var s=tm(b.start),e=tm(b.end),n=b.n,L=(e-s)/n,out=[];for(var i=0;i<n;i++)out.push(fmt(Math.round(s+i*L))+'–'+fmt(Math.round(s+(i+1)*L)));return out;}
function talksFor(ms,blk){return ((D.talks||{})[ms]||{})[blk]||[];}
function roomOf(ms){return (D.rooms||{})[ms]||'';}
function blockList(ms,blk){
  var b=D.blocks[blk],t=talksFor(ms,blk),any=Object.keys((D.talks||{})[ms]||{}).length,h;
  if(!t.length){
    if(any) return '<p class="ss-none">No talks scheduled in this session.</p>';
    var sl=slots(b);h='<ol class="ss-talks">';
    for(var i=0;i<b.n;i++)h+='<li><span class="ss-t">'+sl[i]+'</span><span class="ss-x ss-tba">Talk to be announced</span></li>';
    return h+'</ol>';
  }
  h='<ol class="ss-talks">';
  t.forEach(function(x){
    var aff=x.affil?'<span class="ss-aff">, '+esc(x.affil)+'</span>':'',who=esc(x.speaker||'')+aff;
    h+='<li class="'+(x.invited?'ss-inv':'')+'"><span class="ss-t">'+esc(x.time||'')+'</span><span class="ss-x">'+(x.invited?'<span class="ss-badge">Invited speaker</span>':'')+(x.mode?'<span class="ss-badge ss-mode-b">'+(x.mode==='online'?'Online':'In person')+'</span>':'')+(x.title?'<b>'+esc(x.title)+'</b><em>'+who+'</em>':'<b>'+esc(x.speaker||'')+'</b>'+aff+(x.invited?'':'<em class="ss-tba">Title to be announced</em>'))+'</span></li>';
  });
  return h+'</ol>';
}
/* ---------- dialog on schedule page ---------- */
var dlg;
function ensureDialog(){
  if(dlg) return dlg;
  dlg=document.createElement('dialog');dlg.className='sch-dialog';dlg.setAttribute('aria-labelledby','sch-dlg-title');
  dlg.innerHTML='<div class="sch-dlg-in"><button type="button" class="sch-dlg-x" aria-label="Close">×</button><div id="sch-dlg-body"></div></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.sch-dlg-x'))dlg.close();});
  dlg.addEventListener('close',function(){document.documentElement.classList.remove('sch-lock');if(dlg._from)dlg._from.focus();});
  return dlg;
}
function open(html,from){var d=ensureDialog();document.getElementById('sch-dlg-body').innerHTML=html;d._from=from;document.documentElement.classList.add('sch-lock');if(d.showModal)d.showModal();else d.setAttribute('open','');d.querySelector('.sch-dlg-in').scrollTop=0;}
var DAYN={'22':'Tuesday 22 December','23':'Wednesday 23 December','24':'Thursday 24 December'};
function spCard(sp,on){
  if(!sp) return '<div class="sch-kn-card sch-kn-tba"><span class="sch-kn-ph">?</span><div><h3 class="sch-kn-name">Speaker to be announced</h3><p class="sch-kn-aff">Not yet confirmed</p></div></div>';
  var ph=sp.photo?'<img src="'+esc(sp.photo)+'" alt="'+esc(sp.name)+'" width="96" height="96">':'<span class="sch-kn-ph">'+esc((sp.name||'').replace(/^(Prof|Dr)\.\s*/,'').replace(/\./g,' ').split(/\s+/).filter(Boolean).map(function(w,i,a){return (i===0||i===a.length-1)?w[0]:'';}).join(''))+'</span>';
  var nm=sp.url?'<a href="'+esc(sp.url)+'" target="_blank" rel="noopener">'+esc(sp.name)+'</a>':esc(sp.name);
  return '<div class="sch-kn-card'+(sp.wis?' sch-wis':'')+'">'+ph+'<div><h3 class="sch-kn-name">'+nm+(on?' <span class="ss-badge ss-mode-b">Online</span>':'')+'</h3><p class="sch-kn-aff">'+esc(sp.affil)+'</p>'+(sp.wis?'<p class="sch-wis-tag">Celebrating Women in STEM</p>':'')+(sp.talk?'<p class="sch-kn-talk">'+esc(sp.talk)+'</p>':'')+'</div></div>';
}
function keynote(day,slot,from){
  var v=(D.keynoteSlots||{})[day+'-'+slot],t=D.keynoteTimes[slot],h,list=Array.isArray(v);
  var kick=slot==1?'Plenary Talk':'Keynote talks · 3 parallel sessions';
  h='<p class="sch-dlg-kick">'+kick+' · '+DAYN[day]+' · '+t[0]+'–'+t[1]+'</p><h2 id="sch-dlg-title">'+(slot==1?'Plenary speaker':'Keynote speakers')+'</h2>';
  if(list){
    h+='<div class="sch-kn-list">';
    for(var i=0;i<3;i++){var e=v[i],id=e&&typeof e==='object'?e.id:e;h+=spCard(id?D.keynoteSpeakers[id]:null,e&&e.online);}
    h+='</div>';
  } else h+='<div class="sch-kn-list">'+spCard(v?D.keynoteSpeakers[v]:null)+'</div>';
  h+='<p class="sch-dlg-foot"><a href="speakers.html">See all speakers →</a></p>';
  open(h,from);
}
function linkBox(){var u=D.scheduleLink;return '<div class="sch-linkbox"><p>The detailed schedule of contributory talks and online presentations, symposium by symposium, is available in the document below.</p><a class="btn sch-linkbtn" href="'+esc(u)+'" target="_blank" rel="noopener">View contributory talk schedule \u2197</a></div>';}
function block(blk,from){
  var b=D.blocks[blk],h='<p class="sch-dlg-kick">'+esc(b.date)+' · '+b.start+'–'+b.end+' · '+(b.mode==='online'?'Online':'In person')+'</p><h2 id="sch-dlg-title">'+(b.mode==='online'?'Online Presentations':'Contributed Talks')+': parallel sessions</h2>'+(D.scheduleLink?linkBox():'<p class="sch-dlg-sub">Select a symposium to see its full schedule. Expand a row to preview its talks.</p><p class="sch-tent">Tentative schedule · subject to change</p><div class="sch-sym-grid">');
  if(D.scheduleLink){open(h,from);return;}
  D.symposia.forEach(function(s){
    var r=roomOf(s.id);
    h+='<details class="sch-sym"><summary><span class="sch-sym-no">MS'+s.no+'</span><a href="symposium-schedule.html#'+s.id+'">'+esc(s.title)+'</a><span class="sch-sym-room">'+(b.mode==='online'?'Online':(r?esc(r):'Room TBA'))+'<i class="sch-chev" aria-hidden="true">▾</i></span></summary>'+blockList(s.id,blk)+'</details>';
  });
  h+='</div>';
  open(h,from);
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('.sch-hit'); if(!t) return;
  if(t.dataset.kind==='kn') keynote(t.dataset.day,t.dataset.slot,t); else block(t.dataset.block,t);
});
/* ---------- symposium-schedule page ---------- */
var list=document.getElementById('ss-list'),chips=document.getElementById('ss-chips');
if(list&&D.scheduleLink){
  if(chips)chips.style.display='none';
  list.innerHTML=linkBox();
}else if(list){
  var order=['22-pm','22-on','23-am','23-pm','23-on','24-am','24-pm'];
  chips.innerHTML=D.symposia.map(function(s){return '<a href="#'+s.id+'" title="'+esc(s.title)+'">MS'+s.no+'</a>';}).join('');
  list.innerHTML=D.symposia.map(function(s){
    var r=roomOf(s.id);
    return '<article class="ss-card" id="'+s.id+'"><header><span class="ss-no">Symposium '+s.no+'</span><h3>'+esc(s.title)+'</h3><p>Conveners: '+s.conveners.map(esc).join(', ')+(r?' · Venue: '+esc(r):'')+'</p><a class="sym-sched-link" href="symposiums.html#'+s.id+'">Topics &amp; details →</a></header>'+
      order.map(function(k){var b=D.blocks[k];return '<div class="ss-block ss-'+b.mode+'"><h4>'+esc(b.date)+' · '+b.start+'–'+b.end+'<span class="ss-mode">'+(b.mode==='online'?'Online':'In person')+'</span></h4>'+blockList(s.id,k)+'</div>';}).join('')+'</article>';
  }).join('');
  if(location.hash){var el=document.getElementById(location.hash.slice(1));if(el)window.addEventListener('load',function(){setTimeout(function(){el.scrollIntoView();},150);});}
}
})();
