
function selectPanel(group,key){
 for(const b of group.querySelectorAll(':scope > .switcher button'))b.setAttribute('aria-pressed',String(b.dataset.select===key));
 for(const p of group.querySelectorAll(':scope > [data-panel]')){if(p.dataset.panel!==key)p.querySelectorAll('video,audio').forEach(v=>v.pause());p.hidden=p.dataset.panel!==key;}
}
function openTarget(t){for(let e=t;e;e=e.parentElement){if(e.matches('details'))e.open=true;if(e.matches('[data-panel]'))selectPanel(e.parentElement,e.dataset.panel);}}
function seekTo(b){
 const v=document.getElementById(b.dataset.video);if(!v)return;openTarget(v);
 const go=()=>{v.currentTime=Number(b.dataset.time);v.play().catch(()=>{});};
 if(v.readyState>=1)go();else{v.addEventListener('loadedmetadata',go,{once:true});v.preload='metadata';v.load();}
 v.scrollIntoView({block:'center',behavior:'smooth'});
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.select)selectPanel(b.closest('[data-switcher]'),b.dataset.select);if(b.dataset.video)seekTo(b);});
function reveal(){if(!location.hash)return;const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t){openTarget(t);t.scrollIntoView();}}
window.addEventListener('hashchange',reveal);reveal();
// file:// 下浏览器会拒绝加载 VTT 字幕文件，改用页面内嵌的字幕数据。
if(location.protocol==='file:'&&window.VTTCue){
 for(const v of document.querySelectorAll('video')){
  const data=[...v.parentElement.querySelectorAll('template.cues')];if(!data.length)continue;
  v.querySelectorAll('track').forEach(t=>t.remove());
  for(const tpl of data){const tr=v.addTextTrack('subtitles',tpl.dataset.label,'zh');for(const [a,b,text] of JSON.parse(tpl.innerHTML))tr.addCue(new VTTCue(a,b,text));tr.mode=tpl.dataset.default?'showing':'hidden';}
 }
}
