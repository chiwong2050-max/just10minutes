/* Sister-apps strip ("More helpful apps from us"): the list is baked into each page's HTML
   and refreshed here from the publisher feed once a day (cached in localStorage).
   Feed down or unusable -> the baked links simply stay. Never empty, max 5, never this site. */
(function(){
var F='https://tezza.dev/network.json',H='just10minutes.app',K='j10sis',MAX=5,DAY=864e5;
var box=document.getElementById('relApps');
if(!box||!window.fetch)return;
function ok(d){return/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(d)&&d!==H&&d!=='www.'+H&&d.indexOf('.'+H)<0}
function pick(j){
  var site=j&&j.sites&&j.sites[H],ss=site&&site.sisters;
  if(!ss||!ss.length)return null;
  var ali=(j&&j.aliases)||{},seen={},out=[];
  for(var i=0;i<ss.length&&out.length<MAX;i++){
    var s=ss[i],d=String(ali[s.d]||s.d||'').toLowerCase();
    if(!s.n||!ok(d)||seen[d])continue;
    seen[d]=1;out.push({d:d,n:String(s.n),p:s.p?String(s.p):''});
  }
  return out.length?out:null;
}
function render(list){
  var h=box.querySelector('.relapps-h'),f=document.createDocumentFragment();
  if(!h){h=document.createElement('span');h.className='relapps-h';h.textContent='More helpful apps from us'}
  f.appendChild(h);
  for(var i=0;i<list.length;i++){
    var s=list[i],a=document.createElement('a');
    a.className='relapp';a.rel='noopener';a.href='https://'+s.d+'/?utm_source='+H;
    var b=document.createElement('b');b.textContent=s.n;a.appendChild(b);
    if(s.p){var sm=document.createElement('small');sm.textContent=s.p;a.appendChild(sm)}
    f.appendChild(a);
  }
  box.textContent='';box.appendChild(f);
}
var c=null;try{c=JSON.parse(localStorage.getItem(K))}catch(e){}
if(c&&c.s&&c.t&&Date.now()-c.t<DAY){render(c.s);return}
fetch(F).then(function(r){return r.ok?r.json():null}).then(function(j){
  var l=pick(j);if(!l)return;
  render(l);try{localStorage.setItem(K,JSON.stringify({t:Date.now(),s:l}))}catch(e){}
}).catch(function(){/* feed unavailable: keep the baked links */});
})();
