/* Independent static behavior; no Craftum account or form service. */
(()=>{
'use strict';
// Resolve inline CSS custom-property URLs against their owning HTML document.
// The consuming stylesheet otherwise changes their base in nested Pages paths.
for(const el of document.querySelectorAll('[style]')){for(const name of Array.from(el.style)){const value=el.style.getPropertyValue(name);if(!value.includes('url('))continue;el.style.setProperty(name,value.replace(/url\(\s*(['"]?)([^'"\)]+)\1\s*\)/g,(all,q,url)=>{try{return 'url("'+new URL(url.trim(),document.baseURI).href+'")'}catch{return all}}),el.style.getPropertyPriority(name));}}

const base=new URL('.',document.currentScript.src);
const labPaths=new Set(['','сотрудничество','если хотите помочь','отделение реабилитации','физическая подготовка','первая помощь','больше фото','page10','идеи и разработки','проект Dалеко Юг-Север','page11']);
const oldHosts=new Set(['ktwschool.com','wz5285.craftum.io','tk6786.craftum.io']);
const relative=u=>{const from=new URL('.',location.href).pathname.split('/').filter(Boolean),to=u.pathname.split('/').filter(Boolean);let n=0;while(n<from.length&&n<to.length&&from[n]===to[n])n++;return ('../'.repeat(from.length-n)+to.slice(n).join('/')+(u.pathname.endsWith('/')?'/':'' )||'./')+u.search+u.hash};
function resolveSource(v){
 let u;try{u=new URL(v,location.href)}catch{return null}
 if(/^(mailto:|tel:)/.test(v))return v;
 if(/^https?:/.test(v)&&!oldHosts.has(u.hostname))return v;
 if(v.startsWith('#'))return document.getElementById(decodeURIComponent(v.slice(1)))?v:null;
 let slug=decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g,'');
 const school=u.hostname==='tk6786.craftum.io'||location.pathname.includes('/mountain-school/');
 if(school&&['','page2','page3'].includes(slug))return relative(new URL('mountain-school/'+(slug?slug+'/':''),base))+u.hash;
 if(labPaths.has(slug))return relative(new URL('ktwschool/'+(slug?slug+'/':''),base))+u.hash;
 return relative(new URL('unavailable.html?page='+encodeURIComponent(slug),base));
}
function disable(a,reason){a.dataset.migrationDisabledReason=reason;a.dataset.originalHref=a.dataset.originalHref||a.getAttribute('href')||'';a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.tabIndex=-1;a.title=reason;a.addEventListener('click',e=>e.preventDefault())}
document.addEventListener('DOMContentLoaded',()=>{
 // Source snapshots sometimes contain several mutually exclusive Craftum modes.
 if(location.pathname.includes('/ktwschool/')){
  const page=document.querySelector('.page');
  const update=()=>{if(!page)return;page.classList.remove('cli-xl','cli-md','cli-sm','rotate');page.classList.add(innerWidth>=1200?'cli-xl':innerWidth>=768?'cli-md':'cli-sm');page.classList.toggle('rotate',innerWidth<1200&&innerWidth>innerHeight)};
  update();addEventListener('resize',update);
 }
 document.querySelectorAll('form').forEach(f=>{
  f.removeAttribute('action');f.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation()},true);
  f.querySelectorAll('button[type=submit],input[type=submit]').forEach(b=>{b.disabled=true;b.title='Отправка отключена до выбора сервиса'});
  if(!f.querySelector('.form-off')){const note=document.createElement('p');note.className='form-off';note.textContent='Отправка формы отключена. Сервис приёма заявок пока не подключён.';f.append(note)}
 });
 const closeDropdowns=()=>{document.querySelectorAll('.cli-header-menu__dropdown_visible').forEach(s=>{s.classList.remove('cli-header-menu__dropdown_visible');s.style.display=''});document.querySelectorAll('.cli-header-menu__button[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))};
 document.addEventListener('click',e=>{if(!e.target.closest('.cli-header-menu'))closeDropdowns()});
 addEventListener('keydown',e=>{if(e.key==='Escape')closeDropdowns()});
 document.querySelectorAll('[data-public-mobile-toggler]').forEach(btn=>{
  const header=btn.closest('section')||btn.parentElement,original=header.querySelector('[data-public-mobile-content]');if(!original)return;
  original.classList.add('migration-school-original');btn.type='button';
  const panel=document.createElement('nav');panel.className='migration-school-panel';panel.setAttribute('aria-label','Меню Горной школы');
  const closer=document.createElement('button');closer.type='button';closer.className='migration-school-close';closer.id=btn.id+'-mobile-close';closer.dataset.sourceControlId=btn.id;closer.setAttribute('aria-label','Закрыть меню');
  const icon=btn.querySelector('.cli-header-toggler__close svg')?.cloneNode(true);if(icon){icon.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));closer.append(icon)}else closer.textContent='×';
  const list=document.createElement('div');list.className='migration-school-links';const copies=[];
  original.querySelectorAll('a[href]').forEach(a=>{const link=document.createElement('a');link.className='migration-school-link';link.id=a.id+'-mobile';link.dataset.sourceControlId=a.id;link.href=a.getAttribute('href');link.textContent=a.textContent.trim();if(a.target)link.target=a.target;list.append(link);copies.push([a,link])});
  panel.append(closer,list);document.body.append(panel);
  const sync=()=>{const info=getComputedStyle(original),nav=getComputedStyle(original.querySelector('nav'));panel.style.padding=info.padding;panel.style.backgroundColor=info.backgroundColor==='rgba(0, 0, 0, 0)'?'#bf360c':info.backgroundColor;list.style.gap=nav.rowGap==='normal'?'20px':nav.rowGap;copies.forEach(([a,link])=>{const s=getComputedStyle(a.querySelector('p')||a),b=getComputedStyle(a);for(const key of ['fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','textTransform'])link.style[key]=s[key];link.style.color=b.color;link.style.padding=b.padding;link.style.borderRadius=b.borderRadius;link.style.transition=b.transition;link.style.setProperty('--migration-school-hover-color',b.getPropertyValue('--hover-color')||'#fff')})};
  const close=(focus=false)=>{panel.classList.remove('is-open');original.classList.remove('opened','migration-menu-open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Открыть меню');btn.removeAttribute('aria-hidden');btn.tabIndex=0;if(focus)btn.focus()};
  btn.setAttribute('aria-label','Открыть меню');btn.setAttribute('aria-expanded','false');
  btn.addEventListener('click',()=>{sync();const open=!panel.classList.contains('is-open');panel.classList.toggle('is-open',open);original.classList.toggle('opened',open);btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');if(open){btn.setAttribute('aria-hidden','true');btn.tabIndex=-1;closer.focus()}else close()});
  closer.addEventListener('click',()=>close(true));copies.forEach(([,a])=>a.addEventListener('click',()=>close()));
  original.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>close()));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('is-open'))close(true)});
  document.addEventListener('click',e=>{if(panel.classList.contains('is-open')&&!panel.contains(e.target)&&!btn.contains(e.target))close()});
  addEventListener('resize',()=>{sync();if(innerWidth>=1200)close()});sync();
 });
 document.querySelectorAll('[data-header-open],[data-header-close],.swiper-button-next,.swiper-button-prev,.swiper-pagination-bullet,[data-video-btn]').forEach(el=>{if(['BUTTON','A','INPUT'].includes(el.tagName))return;el.setAttribute('role','button');el.tabIndex=0;el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();el.click()}},true)});
 let dialog;
 const showPhoto=img=>{
  if(!dialog){dialog=document.createElement('dialog');dialog.className='migration-lightbox';dialog.innerHTML='<button type="button" aria-label="Закрыть фотографию">×</button><img alt="">';document.body.append(dialog);dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}
  const large=dialog.querySelector('img');large.src=img.src;large.alt=img.alt||'Фотография проекта';dialog.showModal();
 };
 document.querySelectorAll('a').forEach(a=>{
  if(a.dataset.migrationDisabled==='true'){disable(a,a.dataset.migrationDisabledReason||'Действие недоступно во время переноса');return}
  const raw=a.getAttribute('href')||'',unknown=!raw||raw==='#'||raw.startsWith('javascript:'),img=a.querySelector('img');
  if(unknown&&(a.dataset.anchor||a.dataset.href)){
   const target=resolveSource(a.dataset.anchor||a.dataset.href);if(target){a.href=target;return}
  }
  if(/^https?:/.test(raw)&&oldHosts.has(new URL(raw).hostname)){a.href=resolveSource(raw);return}
  if(img?.dataset.zoomable==='true'&&!img.src.includes('/assets/archive-home/')){
   a.href=img.src;a.addEventListener('click',e=>{e.preventDefault();showPhoto(img)});return;
  }
  if(unknown&&img&&img.dataset.zoomable!=='true'&&!a.dataset.anchor&&!a.dataset.href&&!a.dataset.popup){
   const span=document.createElement('span');for(const attr of a.attributes)if(!['href','target'].includes(attr.name))span.setAttribute(attr.name,attr.value);span.dataset.sourceDecorative='true';span.append(...a.childNodes);a.replaceWith(span);return;
  }
  if(unknown&&!a.hasAttribute('data-submenu'))disable(a,'Действие недоступно во время переноса: исходная цель не сохранена');
  if(/^https?:/.test(a.getAttribute('href')||''))a.rel='noopener noreferrer';
 });

 document.querySelectorAll('img[data-zoomable="true"]').forEach((img,index)=>{
  if(img.closest('a')||img.src.includes('/assets/archive-home/'))return;
  const trigger=img.closest('.cli-gallery-pic')||img;
  trigger.setAttribute('role','button');trigger.tabIndex=0;
  trigger.setAttribute('aria-label',img.alt?'Открыть фотографию: '+img.alt:'Открыть фотографию '+(index+1));
  trigger.dataset.migrationPhoto='standalone';
  trigger.addEventListener('click',()=>showPhoto(img));
  trigger.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();trigger.click()}});
 });
 document.querySelectorAll('[data-video-options][data-video]').forEach(box=>{
  let cfg;try{cfg=JSON.parse(box.dataset.videoOptions)}catch{return}
  const id=box.dataset.video;if(cfg.service!=='youtube'||!/^[-_a-zA-Z0-9]{11}$/.test(id))return;
  const btn=box.querySelector('[data-video-btn]');if(!btn)return;btn.type='button';btn.setAttribute('aria-label','Воспроизвести видео YouTube');
  btn.addEventListener('click',()=>{const f=document.createElement('iframe');f.title='Видео Kotlin School';f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&mute='+(cfg.mute?'1':'0')+'&loop='+(cfg.loop?'1':'0')+(cfg.loop?'&playlist='+id:'');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.style.cssText='width:100%;height:100%;border:0;position:absolute;inset:0';box.replaceChildren(f)});
 });
 document.querySelectorAll('[data-script=map][data-options]').forEach(box=>{try{const cfg=JSON.parse(atob(box.dataset.options)),a=document.createElement('a');a.textContent='Открыть карту';a.href='https://yandex.ru/maps/?pt='+cfg.center[1]+','+cfg.center[0]+'&z='+cfg.zoom+'&l=map';a.target='_blank';a.rel='noopener noreferrer';a.className='migration-map-link';box.replaceChildren(a)}catch{}});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('migration-reveal-pending');observer.unobserve(entry.target)}}),{threshold:0.03});
  document.querySelectorAll('.wow').forEach(el=>{if(el.dataset.wowDuration)el.style.animationDuration=el.dataset.wowDuration;if(el.dataset.wowDelay)el.style.animationDelay=el.dataset.wowDelay;el.classList.add('migration-reveal-pending');observer.observe(el)});
 }
});
})();
