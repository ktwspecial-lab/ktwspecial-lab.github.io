/* Independent static behavior; no Craftum account or form service. */
(()=>{
'use strict';
// Resolve inline CSS custom-property URLs against their owning HTML document.
// The consuming stylesheet otherwise changes their base in nested Pages paths.
for(const el of document.querySelectorAll('[style]')){for(const name of Array.from(el.style)){const value=el.style.getPropertyValue(name);if(!value.includes('url('))continue;el.style.setProperty(name,value.replace(/url\(\s*(['"]?)([^'"\)]+)\1\s*\)/g,(all,q,url)=>{try{return 'url("'+new URL(url.trim(),document.baseURI).href+'")'}catch{return all}}),el.style.getPropertyPriority(name));}}

const base=new URL('.',document.currentScript.src);
const labPaths=new Set(['','сотрудничество','если хотите помочь','отделение реабилитации','физическая подготовка','первая помощь','больше фото','page10','идеи и разработки','проект Dалеко Юг-Север','page11']);
const oldHosts=new Set(['ktwschool.com','wz5285.craftum.io']);
const relative=u=>{const from=new URL('.',location.href).pathname.split('/').filter(Boolean),to=u.pathname.split('/').filter(Boolean);let n=0;while(n<from.length&&n<to.length&&from[n]===to[n])n++;if(!to.length)return ('../'.repeat(from.length)||'./')+u.search+u.hash;return ('../'.repeat(from.length-n)+to.slice(n).join('/')+(u.pathname.endsWith('/')?'/':'' )||'./')+u.search+u.hash};
function resolveSource(v){
 let u;try{u=new URL(v,location.href)}catch{return null}
 if(/^(mailto:|tel:)/.test(v))return v;
 if(/^https?:/.test(v)&&!oldHosts.has(u.hostname))return v;
 if(v.startsWith('#'))return document.getElementById(decodeURIComponent(v.slice(1)))?v:null;
 if(u.pathname==='/'&&u.hash)return ["9fd3d9af-06b6-4df3-b3e4-08aca0da795c","f9c2a512-5db2-42d7-85dd-4c33fea6c084","38494489-0bf9-4bc2-b769-28e4c3c1dfbd","cf794b15-71fa-44b6-8a43-e0b811c471d2","3cbe9c60-2eac-488c-be36-836602c27f76","f4fd8e1f-18c1-4ebd-a244-3048fc338269","ea8d4543-dc3e-46de-897b-83ed1f53bd30","957be4ff-cf06-4433-8f54-017a818147af","68ad72a3-81f0-4d2b-914d-e571e6dd40d4","dca7b5c3-187a-4c0b-84c3-a35485996279","13628f73-4a0b-49dd-a3fd-2cdd074a84c7","fe0b6c65-b9f5-48f6-8390-d13b68271d53","ecdb11a8-d376-4fb4-aadb-49cd2fbf9e3e","fcfda728-9c80-462b-9413-b19e32c3fdf8","1b510965-c819-49be-a09f-9f5839cc152b","3507631c-49f6-43e0-97e6-1a47b2c8774a","0ec72599-9897-466d-90be-e5be96b48f89","a037f7fe-0210-4413-8df4-8e3f69ecc4c3","2034ee95-a0b5-4bcd-87fd-4c4ca5b30ceb","e3e58a1d-36cf-431f-a12b-b77f2f510115","38c6ef6b-4ab2-4196-adfe-4f2c54e23472","b17ca568-835c-45c5-a1c8-4fd3ee66be31","891193e8-ec30-48a9-844a-d35738c6adce","4e7bf922-911b-42dd-a90a-e8e1a7fa7c89","1b591358-3d31-4761-80a3-090ac988560c","e0c36b03-42e6-482c-a708-e1664694cba2","261b1cdd-2d17-4eb0-9082-df2384f0e2ac","bbfff5e1-851d-460c-b4cb-5c24e73240eb","fca7b04c-fe84-4972-942b-d7da4145d8f5","e12d9fa5-dafb-4206-8d68-b0566e052a02","e57b52ca-31c4-4d46-ab82-9eddd9efa62f","6f2a83e5-1651-4c4a-8749-0cb4f46bf3b3","4b45640b-9e22-4f6c-b73d-77d3b56c4657","24c1256f-0e0e-4f6d-b587-92b591d99718","4abe19bf-6039-47fe-8a70-cb5289168f58","52e77c2d-7591-48de-9491-c13cd5ef4861","f8e5c60c-6e51-41aa-81fa-82126f6a0fea"].includes(u.hash.slice(1))?new URL(u.hash,base).href:new URL('unavailable.html',base).href;
 let slug=decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g,'');
 if(labPaths.has(slug))return relative(new URL(slug?slug+'/':'',base))+u.hash;
 return relative(new URL('unavailable.html?page='+encodeURIComponent(slug),base));
}
function disable(a,reason){a.dataset.migrationDisabledReason=reason;a.dataset.originalHref=a.dataset.originalHref||a.getAttribute('href')||'';a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.tabIndex=-1;a.title=reason;a.addEventListener('click',e=>e.preventDefault())}
document.addEventListener('DOMContentLoaded',()=>{
 // Source snapshots sometimes contain several mutually exclusive Craftum modes.
 {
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
 document.querySelectorAll('[data-header-open],[data-header-close],.swiper-button-next,.swiper-button-prev,.swiper-pagination-bullet,[data-video-btn]').forEach(el=>{if(['BUTTON','A','INPUT'].includes(el.tagName))return;el.setAttribute('role','button');el.tabIndex=0;el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();el.click()}},true)});
 let dialog;
 const showPhoto=img=>{
  if(!dialog){dialog=document.createElement('dialog');dialog.className='migration-lightbox';dialog.innerHTML='<button type="button" aria-label="Закрыть фотографию">×</button><img alt="">';document.body.append(dialog);dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}
  const large=dialog.querySelector('img');large.src=img.src;large.alt=img.alt||'Фотография проекта';dialog.showModal();
 };
 document.querySelectorAll('a').forEach(a=>{
  if(a.dataset.migrationDisabled==='true'){disable(a,a.dataset.migrationDisabledReason||'Действие недоступно во время переноса');return}
  const raw=a.getAttribute('href')||'',unknown=!raw||raw==='#'||raw.startsWith('javascript:'),img=a.querySelector('img');
  if(unknown&&(a.dataset.anchor||a.dataset.href||a.textContent.trim()==="реабилитация")){
   const label=a.textContent.trim().toLowerCase();
   const routes={'природа человека':'page11/','dалеко юг-север':'проект Dалеко Юг-Север/','детские экспедиции':'expeditions/','реабилитация':'отделение реабилитации/'};
   const target=routes[label]?new URL(routes[label],base).href:resolveSource(a.dataset.anchor||a.dataset.href);if(target){a.href=target;return}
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
