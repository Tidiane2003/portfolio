/* Shared demo frame: language, tabs (live demo / features / how it is built). */
var LANG='en';
try{LANG=localStorage.getItem('ctm-lang')||''}catch(e){}
var q=new URLSearchParams(location.search).get('lang');if(q)LANG=q;
if(LANG!=='en'&&LANG!=='fr')LANG=/^fr/i.test(navigator.language)?'fr':'en';
function t(en,fr){return LANG==='fr'?fr:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(s){return document.querySelector(s)}
var toastT;
function toast(m){var e=$('#toast');e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){e.hidden=true},2800)}
function download(name,text,type){var u=URL.createObjectURL(new Blob([text],{type:type||'text/plain'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},3000)}
function startDemo(D){
  var tab=location.hash.slice(1);if(['demo','features','build'].indexOf(tab)<0)tab='demo';
  function frame(){
    document.documentElement.lang=LANG;document.title=D.title()+' · Demo · Cheikh Tidiane Mbow';
    $('#app').innerHTML='<div class="wrap"><nav class="top"><a href="../index.html#projects">← '+t('Back to portfolio','Retour au portfolio')+'</a><span><button data-lang="en" aria-pressed="'+(LANG==='en')+'">EN</button> <button data-lang="fr" aria-pressed="'+(LANG==='fr')+'">FR</button></span></nav><h1>'+D.title()+'</h1><p class="mute">'+D.intro()+'</p><span class="badge">'+D.badge()+'</span><div class="tabs">'+[['demo',t('Live demo','Démo interactive')],['features',t('All features','Toutes les fonctions')],['build',t('How it is built','Construction')]].map(function(x){return '<button data-tab="'+x[0]+'" aria-pressed="'+(tab===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><main id="view"></main></div>';
    var v=$('#view');
    if(tab==='demo')D.mount(v);
    else if(tab==='features')v.innerHTML='<div class="grid">'+D.features().map(function(f){return '<section class="box"><h2>'+f[0]+'</h2><ul>'+f[1].map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul></section>'}).join('')+'</div>';
    else{var b=D.build();v.innerHTML='<section class="box"><h2>'+t('Architecture','Architecture')+'</h2><div class="flow">'+b.flow.map(function(f){return '<span>'+f+'</span>'}).join('<b>→</b>')+'</div></section><section class="box"><h2>'+t('Build stages','Étapes de construction')+'</h2><ol class="steps">'+b.steps.map(function(s){return '<li><h3>'+s[0]+'</h3><p class="mute">'+s[1]+'</p></li>'}).join('')+'</ol></section>'}
  }
  document.addEventListener('click',function(e){
    var l=e.target.closest('[data-lang]'),b=e.target.closest('[data-tab]');
    if(l){LANG=l.dataset.lang;try{localStorage.setItem('ctm-lang',LANG)}catch(x){}frame()}
    if(b){tab=b.dataset.tab;history.replaceState(null,'','#'+tab);frame()}
  });
  frame();
}
