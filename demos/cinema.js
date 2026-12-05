(function(){
var stage,z=1,scene=0,timer;
function P(){return[
 {id:'quotes',n:t('Quotes & Invoices','Devis & Factures'),d:t('Business management app: quotes, invoices, VAT, payments.','Application de gestion : devis, factures, TVA, paiements.'),h:'quotes.html'},
 {id:'cyberart',n:'CyberArt',d:t('Cybersecurity learning platform in 8 modules.','Apprentissage de la cybersécurité en 8 modules.'),h:'cyberart.html'},
 {id:'about',n:t('The author','L’auteur'),d:t('Cheikh Tidiane Mbow, web and mobile developer in Dakar.','Cheikh Tidiane Mbow, développeur web et mobile à Dakar.'),h:'../index.html#about'}]}
function scenes(){return[['Cheikh Tidiane Mbow',t('Scene 1 · The developer','Scène 1 · Le développeur')],[t('Build','Créer'),t('Scene 2 · Web & mobile','Scène 2 · Web & mobile')],[t('Protect','Protéger'),t('Scene 3 · Cybersecurity & networks','Scène 3 · Cybersécurité & réseaux')]]}
function reel(){var s=scenes()[scene];$('#reel').innerHTML='<span>'+s[1]+'</span><b>'+s[0]+'</b>'}
function front(w){w.style.zIndex=++z}
function open(id){var old=stage.querySelector('[data-w="'+id+'"]');if(old){old.hidden=false;return front(old)}
 var p=P().filter(function(x){return x.id===id})[0],w=document.createElement('section'),i=stage.querySelectorAll('.w').length;
 w.className='w';w.dataset.w=id;w.setAttribute('aria-label',p.n);
 var narrow=stage.clientWidth<600;w.style.left=(narrow?8:30+i*80)+'px';w.style.top=(narrow?8+i*40:30+i*40)+'px';
 w.innerHTML='<header><b>'+p.n+'</b><button data-c="min" aria-label="'+t('Minimise','Réduire')+'">–</button><button data-c="max" aria-label="'+t('Maximise','Agrandir')+'">□</button><button data-c="x" aria-label="'+t('Close','Fermer')+'">×</button></header><div><p>'+p.d+'</p><a href="'+p.h+'">'+t('Open this project','Ouvrir ce projet')+' →</a></div>';
 stage.appendChild(w);front(w);
 var h=w.querySelector('header');
 h.addEventListener('pointerdown',function(e){if(e.target.closest('button')||w.classList.contains('max'))return;var x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;h.setPointerCapture(e.pointerId);
  h.onpointermove=function(m){w.style.left=Math.max(0,Math.min(stage.clientWidth-w.offsetWidth,m.clientX-x))+'px';w.style.top=Math.max(0,Math.min(stage.clientHeight-100,m.clientY-y))+'px'};
  h.onpointerup=h.onpointercancel=function(){h.onpointermove=null}});
 w.addEventListener('pointerdown',function(){front(w)});
}
startDemo({
 title:function(){return t('Cinematic portfolio','Portfolio cinématographique')},
 intro:function(){return t('A portfolio told in scenes, where each project opens in its own window. Drag, minimise, maximise.','Un portfolio raconté en scènes, où chaque projet ouvre sa fenêtre. Déplacez, réduisez, agrandissez.')},
 badge:function(){return t('Demo version of the concept','Version de démonstration du concept')},
 mount:function(v){clearInterval(timer);v.innerHTML='<div class="stage" id="stage"><div class="reel" id="reel" aria-live="off"></div><div class="dock">'+P().map(function(p){return'<button data-o="'+p.id+'">'+p.n+'</button>'}).join('')+'<button data-next="1">▶ '+t('Next scene','Scène suivante')+'</button></div></div>';
  stage=$('#stage');reel();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(function(){if(!$('#reel'))return clearInterval(timer);scene=(scene+1)%3;reel()},4500);
  stage.addEventListener('click',function(e){var o=e.target.closest('[data-o]'),c=e.target.closest('[data-c]');if(o)open(o.dataset.o);if(e.target.closest('[data-next]')){clearInterval(timer);scene=(scene+1)%3;reel()}
   if(c){var w=c.closest('.w');if(c.dataset.c==='x')w.remove();else if(c.dataset.c==='min')w.hidden=true;else w.classList.toggle('max')}})},
 features:function(){return[[t('Storytelling','Narration'),[t('Letterbox frame and scene titles','Cadre cinéma et titres de scènes'),t('Automatic or manual scene changes','Scènes automatiques ou manuelles')]],[t('Project windows','Fenêtres de projets'),[t('Open, drag, minimise, maximise, close','Ouvrir, déplacer, réduire, agrandir, fermer'),t('Dock to restore a window','Barre pour rouvrir une fenêtre'),t('Mouse and touch','Souris et tactile')]],[t('Access','Accessibilité'),[t('Keyboard-reachable controls','Commandes accessibles au clavier'),t('Reduced-motion respected','Respect de la réduction des animations')]]]},
 build:function(){return{flow:[t('Scenes','Scènes'),t('Window manager','Gestionnaire de fenêtres'),t('Project pages','Pages projets'),t('Static hosting','Hébergement statique')],steps:[[t('Art direction','Direction artistique'),t('Dark stage, letterbox bars, large titles.','Scène sombre, bandes cinéma, grands titres.')],[t('Interaction','Interaction'),t('Pointer events drive dragging; stacking order follows focus.','Les événements pointeur gèrent le déplacement ; la fenêtre active passe devant.')],[t('Content','Contenu'),t('Each window links to a project.','Chaque fenêtre mène à un projet.')],[t('Responsive and accessible','Responsive et accessible'),t('Layout adapts to phones; motion can be switched off by the system.','Adapté au mobile ; animations désactivables par le système.')]]}}
});
})();
