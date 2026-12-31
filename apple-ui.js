/* Presentation only: no grading, account, bank, synchronization or progress mutations. */
(function(){
 'use strict';
 var root=document.documentElement;
 root.dataset.appleAppearance='dark';
 var paths={
  home:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  book:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
  review:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  library:'<path d="M4 4v16M9 4v16M14 4v16M18 4l3 16"/>',
  chart:'<path d="M4 3v17h17M9 15V9m5 6V5m5 10v-5"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 8.5a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2.5M12 17h.01"/>',
  bell:'<path d="M5 16h14l-1.5-2V9a5.5 5.5 0 0 0-11 0v5L5 16Zm5 4h4"/>',
  folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  flash:'<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>',
  note:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4m-4 5h4m-4 5h4m4-9h5m-5 5h5"/>',
  cases:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 12h18m-11 0v3h4v-3"/>',
  hat:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 3v6c4 3 8 3 12 0v-6m4-3v9"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  alert:'<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3h.01"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 5 2 5 3 1 1 3h6l1-3 3-1 2-5-2-5-3-1-1-3H9Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',
  shuffle:'<path d="M3 6h3c4 0 8 12 12 12h3m-4-4 4 4-4 4M3 18h3c1.5 0 3-2 4-4m4-4c1-2 2.5-4 4-4h3m-4-4 4 4-4 4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  flag:'<path d="M5 22V3h14l-3 5 3 5H5"/>',
  plane:'<path d="m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13"/>',
  arrow:'<path d="M19 12H5m6-6-6 6 6 6"/>',
  layers:'<path d="m3 7 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>'
 };
 function svg(name){var node=document.createElementNS('http://www.w3.org/2000/svg','svg');node.setAttribute('viewBox','0 0 24 24');node.setAttribute('fill','none');node.setAttribute('stroke','currentColor');node.setAttribute('stroke-width','1.55');node.setAttribute('stroke-linecap','round');node.setAttribute('stroke-linejoin','round');node.setAttribute('aria-hidden','true');node.setAttribute('focusable','false');node.setAttribute('class','apple-line-icon');node.innerHTML=paths[name]||paths.layers;return node;}
 function slot(node,name){if(!node)return;if(node.dataset.appleLine===name&&node.querySelector('svg'))return;node.replaceChildren(svg(name));node.dataset.appleLine=name;}
 var glyphs={'🅣':'note','★':'star','📖':'book','📚':'library','🏠':'home','📊':'chart','🔤':'library','⏱️':'clock','⏱':'clock','🧠':'review','🔁':'review','🔂':'review','🗓️':'calendar','📅':'calendar','🎯':'target','🎓':'hat','⚡':'flash','📓':'note','📋':'cases','⚙️':'gear','⚙':'gear','🔍':'search','👤':'user','❓':'help','🔔':'bell','🗂️':'folder','🗂':'folder','🚩':'flag','📝':'note','✈':'plane','💾':'download','🔄':'review','🛠️':'gear','🗑️':'x','⌨️':'layers','🔀':'shuffle','💡':'sun','📄':'note','📲':'layers','👑':'user','✅':'check','❌':'x','🤔':'help','🆕':'layers','✨':'flash','📕':'book','🟢':'layers','🟡':'layers','🔴':'layers','⚠️':'alert','🔗':'layers','💼':'cases','🧭':'target','🏷️':'layers','🎛️':'gear','🤖':'layers','🗃️':'library','🖼️':'layers','🔥':'flash','🏅':'hat','📢':'bell','📩':'note','✉️':'note','✏️':'note','✏':'note','🚫':'alert','⏸':'alert','🚪':'arrow','➕':'layers','⬇':'download','🧾':'note','🌐':'layers','🕑':'clock','👥':'user','🎬':'book','🚨':'alert','⌂':'home','♙':'user','▥':'chart','◎':'target','◇':'note','◉':'bell'};
 glyphs['🗺️']='layers';glyphs['🗺']='layers';
 function decorate(scope){
  scope=scope||document;
  function all(selector){var rows=Array.from(scope.querySelectorAll(selector));if(scope.nodeType===1&&scope.matches(selector))rows.unshift(scope);return rows;}

  all('input[placeholder],textarea[placeholder]').forEach(function(node){var text=node.getAttribute('placeholder'),clean=text;Object.keys(glyphs).forEach(function(g){clean=clean.split(g).join('');});if(clean!==text)node.setAttribute('placeholder',clean.trim());});
  var fixed={'#nb-home .nav-icon':'home','#nb-study .nav-icon':'book','#nb-apple-review .nav-icon':'review','#nb-apple-materials .nav-icon':'library','#nb-textbook .nav-icon':'book','#nb-vocab .nav-icon':'library','#nb-stats .nav-icon':'chart','#btn-back':'arrow','#btn-mypage':'user','#btn-guide':'help','.hh-gear':'gear'};
  Object.keys(fixed).forEach(function(selector){all(selector).forEach(function(node){slot(node,fixed[selector]);});});
  var news=document.getElementById('btn-news');if(news&&!news.querySelector('svg')){Array.from(news.childNodes).forEach(function(n){if(n.nodeType===3)n.remove();});news.insertBefore(svg('bell'),news.firstChild);}
  var backLink=scope.querySelector('.topbar>a.topbar-btn');if(backLink)slot(backLink,'folder');
  all('.bi,.qe-ic,.todo-ico,.mp-ic,.card-icon,.lp-news-ic,.lp-focus-icon,.mp-avatar,.qsearch-ic,.hp-ic,.sfqc-action-ic').forEach(function(node){var text=node.textContent.trim();var key=Object.keys(glyphs).find(function(g){return text.includes(g);});if(key)slot(node,glyphs[key]);else if(node.matches('.sfqc-action-ic')&&!node.querySelector('svg'))slot(node,text.includes('✓')?'check':'note');});
  all('.bmbtn').forEach(function(node){var on=node.getAttribute('aria-pressed')==='true';if(!node.querySelector('svg'))slot(node,'star');node.classList.toggle('apple-starred',on);});
  all('button,summary,label.chip,.sc-head,.nb-head,.pgi-head,.pgl-title,#flight-title,.sfqc-adminhead h2,.sfqc-tab,.sfqc-sec,.sfqc-cmp-card h3,.sfqc-title,.ob-title,.les-intro,.qbadge,.bank-brand,.sec-label,.gc-mtitle,.gc-mname,.hh-cd,.hh-streak').forEach(function(node){
   if(node.closest('.choices,.qtext,.exp-box,.les-body,.les-code')||node.matches('.choice'))return;
   var walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),texts=[];while(walker.nextNode())if(!walker.currentNode.parentElement.closest('svg'))texts.push(walker.currentNode);
   texts.forEach(function(textNode){var text=textNode.nodeValue,key=Object.keys(glyphs).find(function(g){return text.includes(g);});if(!key)return;var clean=text;Object.keys(glyphs).forEach(function(g){clean=clean.split(g).join('');});if(clean===text)return;textNode.nodeValue=clean;if(!node.querySelector('svg')){node.classList.add('apple-icon-control');node.insertBefore(svg(glyphs[key]),node.firstChild);}});
  });
  refineDisclosures();
  refineSecondaryDisclosures();
  all('.ob-icon,.acq-ic').forEach(function(node){if(!node.querySelector('svg'))slot(node,node.matches('.acq-ic')?'hat':'book');});
  all('.bank-brand').forEach(function(node){if(node.querySelector('.apple-brand-logo'))return;var image=document.createElement('img');image.className='apple-brand-logo';image.alt='';image.width=36;image.height=36;var icon=scope.querySelector('link[rel=icon]');if(icon)image.src=icon.href;node.replaceChildren(image,document.createTextNode('SF-exam'));});
  all('.toast').forEach(function(node){if(!node.hasAttribute('role'))node.setAttribute('role','status');});
  all('#sfqc-fullstop').forEach(function(node){node.classList.toggle('apple-positive',node.textContent.includes('解除'));});
  all('.sfqc-kpi .n').forEach(function(node){if(node.textContent.includes('🟢')){var dot=document.createElement('span');dot.className='apple-status-dot';dot.setAttribute('aria-hidden','true');node.textContent=node.textContent.replace('🟢','').trim();node.prepend(dot);}});
  all('body:has(.recheck) .icon>.gear').forEach(function(node){slot(node,'gear');});
 }
 function refineSecondaryDisclosures(){
  document.querySelectorAll('details:not(.apple-disclosure)').forEach(function(details){
   var summary=details.querySelector(':scope>summary');if(!summary)return;
   details.classList.add('apple-disclosure','apple-disclosure-compact');
   var copy=document.createElement('span');copy.className='apple-disclosure-copy';
   while(summary.firstChild)copy.appendChild(summary.firstChild);
   var arrow=document.createElement('span');arrow.className='apple-disclosure-arrow';arrow.appendChild(svg('chevron'));summary.append(copy,arrow);
  });
 }
 function refineDisclosures(){
  var settings=document.querySelector('.settings-acc'),body=settings&&settings.querySelector('.settings-body');
  if(body&&!body.dataset.appleGrouped){
   var bars=body.querySelectorAll(':scope>.filter-bar'),labels=body.querySelectorAll(':scope>.sec-label');
   if(bars.length===2&&labels.length===2){
    body.dataset.appleGrouped='true';
    function group(title,kind,items,label){var section=document.createElement('section');section.className='apple-filter-group apple-filter-'+kind;section.setAttribute('role','group');section.setAttribute('aria-label',title);var heading=label||document.createElement('h3');heading.className='apple-filter-label';heading.textContent=title;var row=document.createElement('div');row.className='filter-bar';items.forEach(function(item){if(item)row.appendChild(item);});section.append(heading,row);return section;}
    var source=group('出典','source',Array.from(bars[0].children),labels[0]);
    var sourceLabel=document.createElement('span');sourceLabel.className='apple-filter-hint';sourceLabel.textContent='複数選択可';source.querySelector('.apple-filter-label').appendChild(sourceLabel);
    var target=group('出題対象','target',Array.from(bars[1].children).filter(function(n){return !['chip-d1','chip-d2','chip-d3','chip-shuf','chip-cshuf'].includes(n.id);}),labels[1]);
    var difficulty=group('難易度','difficulty',['chip-d1','chip-d2','chip-d3'].map(function(id){return document.getElementById(id);}));
    var order=group('ランダム出題','order',['chip-shuf','chip-cshuf'].map(function(id){return document.getElementById(id);}));
    var keyword=document.createElement('div');keyword.className='apple-filter-keyword';var select=document.getElementById('f-kw');if(select)keyword.appendChild(select);
    var footer=document.createElement('div');footer.className='apple-filter-footer';var count=document.getElementById('f-count'),reset=body.querySelector('.reset-link');if(count)footer.appendChild(count);if(reset)footer.appendChild(reset);
    bars.forEach(function(bar){bar.remove();});body.append(source,target,difficulty,order,keyword,footer);
    new MutationObserver(function(){refineDisclosures();}).observe(body,{attributes:true,attributeFilter:['class'],subtree:true});
   }
  }
  document.querySelectorAll('.settings-body button.chip').forEach(function(button){if(button.getAttribute('role')==='checkbox'){button.removeAttribute('aria-pressed');return;}var value=String(button.classList.contains('on'));if(button.getAttribute('aria-pressed')!==value)button.setAttribute('aria-pressed',value);});
  document.querySelectorAll('#f-kw option').forEach(function(option){if(option.textContent.includes('🏷️'))option.textContent=option.textContent.replace('🏷️','').trim();});
  document.querySelectorAll('.home-progress .hp-t').forEach(function(title){if(title.textContent!=='資格の取得を記録')title.textContent='資格の取得を記録';});
  [
   ['.settings-acc','出題設定','gear'],['.ff-cert-progress','資格の進行・取得設定','hat'],['.ff-review-panel','復習メニュー','review'],['.apple-missions','XP・ミッション','target'],['.ff-badges-disclosure','獲得バッジ','star']
  ].forEach(function(item){document.querySelectorAll(item[0]).forEach(function(details){
   var summary=details.querySelector(':scope>summary');if(!summary)return;
   if(!details.classList.contains('apple-disclosure')){
    details.classList.add('apple-disclosure');var icon=document.createElement('span');icon.className='apple-disclosure-icon';icon.appendChild(svg(item[2]));
    var copy=document.createElement('span');copy.className='apple-disclosure-copy';var title=document.createElement('span');title.className='apple-disclosure-title';title.textContent=item[1];copy.appendChild(title);
    var existing=summary.querySelector('#ff-review-count');if(existing){existing.classList.add('apple-disclosure-meta');copy.appendChild(existing);}
    if(details.matches('.settings-acc')){var meta=document.createElement('span');meta.className='apple-disclosure-meta';copy.appendChild(meta);}
    var arrow=document.createElement('span');arrow.className='apple-disclosure-arrow';arrow.appendChild(svg('chevron'));summary.replaceChildren(icon,copy,arrow);
   }
   if(details.matches('.settings-acc')){var count=document.getElementById('f-count'),meta=summary.querySelector('.apple-disclosure-meta');var value=count&&count.textContent.trim()||'出典・対象・並び順';if(meta.textContent!==value)meta.textContent=value;}
  });});
 }
 var learningGroup='study';
 function makeHub(id,title,items){var page=document.createElement('section');page.id='pg-apple-'+id;page.className='page apple-hub';page.setAttribute('aria-label',title);var heading=document.createElement('h1');heading.className='apple-hub-title';heading.textContent=title;page.appendChild(heading);var grid=document.createElement('div');grid.className='apple-hub-grid';page.appendChild(grid);
  items.forEach(function(item){var original=item.id&&document.getElementById(item.id),button=original||document.createElement('button');button.type='button';button.className='apple-hub-action';button.removeAttribute('aria-current');button.setAttribute('aria-label',item.label);if(!original)button.addEventListener('click',function(){learningGroup='apple-'+id;if(item.route)window.goTo(item.route);else if(typeof window[item.action]==='function')window[item.action]();});button.replaceChildren();var ico=document.createElement('span');ico.className='apple-hub-icon';ico.appendChild(svg(item.icon));var copy=document.createElement('span');copy.className='apple-hub-copy';var name=document.createElement('strong');name.textContent=item.label;var sub=document.createElement('span');sub.textContent=item.sub;copy.append(name,sub);button.append(ico,copy);var arrow=document.createElement('span');arrow.className='apple-hub-arrow';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');button.append(arrow);grid.appendChild(button);});document.getElementById('app-main').appendChild(page);return page;}
 function arrangeNavigation(){
  var nav=document.querySelector('.bottom-nav');if(!nav)return;
  makeHub('review','復習',[
   {label:'SRS復習',sub:'復習時期が来た問題',icon:'review',action:'startSRS'},
   {label:'間違えた問題',sub:'誤答とブックマーク',icon:'note',action:'startReview'},
   {label:'弱点分野',sub:'正答率の低い分野から出題',icon:'target',action:'startWeakDomains'},
   {label:'重点ループ',sub:'つまずく問題を繰り返す',icon:'review',action:'startLeech'},
   {label:'間違いノート',sub:'理由・メモを確認',icon:'note',action:'openNotebook'},
   {label:'学習統計',sub:'分野別・日別・模試の記録',icon:'chart',id:'nb-stats'}
  ]);
  makeHub('materials','教材',[
   {label:'教科書',sub:'学習ガイド・設定マップ・比較表・図解',icon:'book',id:'nb-textbook'},
   {label:'用語帳',sub:'フラッシュカードで確認',icon:'library',id:'nb-vocab'},
   {label:'授業',sub:'スライドと理解度チェック',icon:'hat',route:'lessons'},
   {label:'直前まとめ',sub:'分野別の重要事項',icon:'note',route:'cram'},
   {label:'高速めくり',sub:'問題と答えを連続で確認',icon:'flash',action:'startQuick'},
   {label:'ケーススタディ',sub:'実務シナリオの関連問題',icon:'cases',action:'openCases'}
  ]);
  ['review','materials'].forEach(function(name){var button=document.createElement('button');button.type='button';button.className='nav-btn';button.id='nb-apple-'+name;var icon=document.createElement('span');icon.className='nav-icon';icon.appendChild(svg(name==='review'?'review':'library'));button.append(icon,document.createTextNode(name==='review'?'復習':'教材'));button.addEventListener('click',function(){window.goTo('apple-'+name);});nav.appendChild(button);});
  var lens=document.createElement('span');lens.className='apple-nav-lens';lens.setAttribute('aria-hidden','true');nav.insertBefore(lens,nav.firstChild);
  var studyButton=document.getElementById('nb-study');studyButton.addEventListener('click',function(){learningGroup='study';},true);
  document.querySelectorAll('.pbtn,.ff-next-best').forEach(function(button){button.addEventListener('click',function(){learningGroup='study';},true);});
  var last='',pending=false;
  function sync(){var page=document.querySelector('.page.active');if(!page)return;var id=page.id.slice(3),group=id==='home'?'home':['textbook','vocab','lessons','cram','apple-materials'].includes(id)?'apple-materials':['stats','apple-review'].includes(id)?'apple-review':id==='exam'?'study':['study','quick'].includes(id)?learningGroup:null;
   nav.querySelectorAll('.nav-btn').forEach(function(b){var active=b.id==='nb-'+group;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
   var active=nav.querySelector('.nav-btn.active');if(active){var a=active.getBoundingClientRect(),n=nav.getBoundingClientRect();lens.hidden=false;lens.style.width=a.width+'px';lens.style.height=a.height+'px';lens.style.transform='translate3d('+(a.left-n.left)+'px,'+(a.top-n.top)+'px,0)';}else lens.hidden=true;
   if(id.startsWith('apple-')){var h=document.getElementById('app-page-title');if(h)h.textContent=(window.CERT_CONFIG&&CERT_CONFIG.shortName||'')+' '+(id==='apple-review'?'復習':'教材');}
   if(last!==id){if(last&&page.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)page.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(.2,.7,.2,1)'});last=id;}
  }
  function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;sync();});}
  var observer=new MutationObserver(schedule);document.querySelectorAll('.page').forEach(function(p){observer.observe(p,{attributes:true,attributeFilter:['class']});});
  addEventListener('resize',schedule);nav.addEventListener('pointermove',function(e){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var b=nav.getBoundingClientRect();nav.style.setProperty('--glass-x',Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100))+'%');});nav.addEventListener('pointerleave',function(){nav.style.setProperty('--glass-x','50%');});
  var back=document.getElementById('btn-back');if(back)back.addEventListener('click',function(e){var p=document.querySelector('.page.active');if(!p)return;var id=p.id.slice(3),target=['textbook','vocab','lessons','cram'].includes(id)?'apple-materials':id==='stats'?'apple-review':['study','quick'].includes(id)&&learningGroup!=='study'?learningGroup:null;if(target){e.preventDefault();e.stopImmediatePropagation();window.goTo(target);}},true);
  schedule();
 }
 function init(){
  var top=document.querySelector('.topbar');
  var catalog=document.querySelector('.hero-copy')||(!document.querySelector('.topbar')&&(document.querySelector('main.wrap')||document.querySelector('body:has(.recheck)>main')));
  if((top||catalog)&&!document.querySelector('.apple-wordmark')){
   var brand=document.createElement('a');brand.className='apple-wordmark';brand.href=top?(window.SFQ_HOME_URL||'../../index.html'):'index.html';brand.setAttribute('aria-label','SF-exam 資格一覧へ');
   var logo=document.createElement('img');logo.className='apple-brand-logo';logo.src=new URL('icons/sf-exam-glass-ribbon.png',new URL(brand.href,location.href)).href;logo.alt='';logo.width=36;logo.height=36;logo.decoding='async';
   var wordmark=document.createElement('span');wordmark.textContent='SF-exam';brand.append(logo,wordmark);
   (top||catalog).insertBefore(brand,(top||catalog).firstChild);
  }
  var names={'.ff-tools-head h2':'教材・演習','.ff-find-head h2':'検索・出題設定','.ff-page-intro h1':'学習統計','.hero h1':'資格一覧'};
  Object.keys(names).forEach(function(selector){var node=document.querySelector(selector);if(node)node.textContent=names[selector];});
  var stats=document.querySelector('.ff-page-intro');if(stats)stats.setAttribute('aria-label','学習統計');
  var cert=document.getElementById('cert-name');
  if(cert&&window.CERT_CONFIG&&CERT_CONFIG.shortName){
   var compactName=function(){if(cert.textContent!==CERT_CONFIG.shortName)cert.textContent=CERT_CONFIG.shortName;cert.setAttribute('aria-label',CERT_CONFIG.certName||CERT_CONFIG.shortName);};
   compactName();new MutationObserver(compactName).observe(cert,{childList:true,subtree:true,characterData:true});
  }
  arrangeNavigation();
  var game=document.getElementById('gamecard');if(game){var disclosure=document.createElement('details');disclosure.className='apple-missions';var summary=document.createElement('summary');summary.textContent='XP・ミッション';disclosure.appendChild(summary);game.parentNode.insertBefore(disclosure,game);disclosure.appendChild(game);}
  decorate();
  // Observe render regions rather than re-scanning the whole body on every text change.
  var pendingRoots=new Set(),queued=false;
  function enqueue(node){if(!node||node.nodeType!==1||node.closest('svg'))return;pendingRoots.add(node);if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;var roots=Array.from(pendingRoots);pendingRoots.clear();roots.forEach(function(root){if(root.isConnected)decorate(root);});});}
  var observed=new WeakSet();
  function watch(root){if(observed.has(root))return;observed.add(root);new MutationObserver(function(records){records.forEach(function(record){if(Array.from(record.addedNodes).some(function(n){return n.nodeType!==1||!n.closest('svg');}))enqueue(record.target.nodeType===1?record.target:record.target.parentElement);});}).observe(root,{childList:true,subtree:true});}
  document.querySelectorAll('.page,.topbar,.bottom-nav,#sfqc-overlay,#sfqc-admin').forEach(watch);
  new MutationObserver(function(records){records.forEach(function(record){record.addedNodes.forEach(function(node){if(node.nodeType===1&&!node.matches('script,style')){watch(node);enqueue(node);}});});}).observe(document.body,{childList:true});
 }
 if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',init);else init();
})();
