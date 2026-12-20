(()=>{'use strict';
if(document.getElementById('zpb-music'))return;
const host=document.createElement('div');host.id='zpb-music';document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<link rel="stylesheet" href="fonts.css?v=1"><style>
:host{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));z-index:30;display:block;width:196px;color:#dbe8ed;font-family:system-ui,-apple-system,"Noto Sans KR",sans-serif}
*{box-sizing:border-box}button{display:flex;align-items:center;gap:11px;width:100%;min-height:48px;padding:9px 13px;border:1px solid #4b6875;border-radius:9px;background:#101a22f2;color:inherit;text-align:left;cursor:pointer;box-shadow:0 6px 24px #0006;backdrop-filter:blur(12px);transition:border-color .18s,background .18s}
button:hover{border-color:#7ec9d5;background:#192b35}button:focus-visible{outline:2px solid #79d9e7;outline-offset:4px}button[aria-pressed="true"]{border-color:#65cbd9;background:#112630f5}
.icon{width:19px;height:19px;flex:none;color:#84a5b3}svg{display:block;width:19px;height:19px}.pause{display:none}button[aria-pressed="true"] .play{display:none}button[aria-pressed="true"] .pause{display:block}button[aria-pressed="true"] .icon{color:#65d8e7}
.copy{display:block;flex:1;min-width:0}.state{display:block;font-size:9px;line-height:1.4;letter-spacing:1.7px;color:#88a4b1}.title{display:block;margin-top:2px;font-size:12px;line-height:1.4;font-weight:600;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
button[aria-pressed="true"] .state{color:#65d8e7}.meter{display:flex;align-items:center;gap:2px;height:19px;flex:none}.meter i{display:block;width:2px;height:3px;background:#6c91a0;border-radius:2px}.meter i:nth-child(2){height:8px}button[aria-pressed="true"] .meter i{background:#65d8e7;animation:zpb-level .9s ease-in-out infinite alternate}button[aria-pressed="true"] .meter i:nth-child(2){animation-delay:-.35s}button[aria-pressed="true"] .meter i:nth-child(3){animation-delay:-.6s}@keyframes zpb-level{from{height:3px}to{height:18px}}
.sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:640px){:host{left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));width:154px}button{gap:8px;padding:8px 10px;min-height:44px}.title{font-size:11px}.state{font-size:8px;letter-spacing:1.2px}.icon,svg{width:16px;height:16px}}
@media(prefers-reduced-motion:reduce){button{transition:none}button[aria-pressed="true"] .meter i{animation:none;height:10px}}
</style>
<button type="button" aria-pressed="false" aria-label="배경음악 재생: 숨겨졌던 세계" title="음악 ON/OFF · 다시 켜면 멈춘 지점부터 이어서 재생">
<span class="icon" aria-hidden="true"><svg class="play" viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.7 16 10 6 16.3Z"/></svg><svg class="pause" viewBox="0 0 20 20" fill="currentColor"><rect x="5" y="4" width="3" height="12" rx=".6"/><rect x="12" y="4" width="3" height="12" rx=".6"/></svg></span>
<span class="copy"><span class="state">BGM OFF</span><span class="title">숨겨졌던 세계</span></span><span class="meter" aria-hidden="true"><i></i><i></i><i></i></span>
</button><span class="sr" role="status" aria-live="polite"></span>
<audio id="zpb-bgm" preload="none" loop src="assets/audio/hidden-world.mp3"></audio>`;
const audio=root.querySelector('audio'),button=root.querySelector('button'),state=root.querySelector('.state'),status=root.querySelector('[role="status"]');
const storageKey='zpb-bgm-position-v1';let pending=false,lastSaved=0;audio.volume=.45;
function save(){try{sessionStorage.setItem(storageKey,String(audio.currentTime))}catch{}}
function render(playing,message){button.setAttribute('aria-pressed',String(playing));button.setAttribute('aria-label',playing?'배경음악 일시정지: 숨겨졌던 세계':'배경음악 재생: 숨겨졌던 세계');button.setAttribute('aria-busy',String(pending));state.textContent=pending?'CONNECTING':playing?'BGM ON':'BGM OFF';if(message)status.textContent=message}
audio.addEventListener('loadedmetadata',()=>{try{const saved=Number(sessionStorage.getItem(storageKey));if(saved>0&&Number.isFinite(audio.duration))audio.currentTime=Math.min(saved,Math.max(0,audio.duration-.25))}catch{}},{once:true});
audio.addEventListener('playing',()=>{pending=false;render(true,'음악 재생 중')});
audio.addEventListener('pause',()=>{pending=false;save();render(false,'음악 일시정지. 다시 켜면 이 지점부터 이어서 재생합니다.')});
audio.addEventListener('timeupdate',()=>{if(performance.now()-lastSaved>2000){save();lastSaved=performance.now()}});
audio.addEventListener('error',()=>{pending=false;render(false,'음악을 불러오지 못했습니다. 버튼을 눌러 다시 시도하세요.');state.textContent='다시 시도'});
button.addEventListener('click',async()=>{if(pending||!audio.paused){pending=false;audio.pause();render(false);return}pending=true;render(false,'음악을 불러오는 중');try{await audio.play()}catch(e){pending=false;render(false,e.name==='AbortError'?'음악 일시정지':'재생 버튼을 다시 눌러 주세요.')}});
window.addEventListener('pagehide',save);
})();