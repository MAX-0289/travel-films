const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
let lang=0, feature=0, queue=[], pos=0
const t=s=>s.split('|')[lang]||s.split('|')[0]
const clients=[
 ['air','Air Macau','澳門航空|澳门航空|Air Macau',[0,1,2,3],'aviation'],
 ['mitco','MITCO','意鄉人|意乡人|Abruzzo, Italy',[4,5,6],'italy'],
 ['hotel','Pousada de São Tiago','澳門聖地牙哥古堡酒店|澳门圣地亚哥古堡酒店|Pousada de São Tiago',[7],'hotel']
]
const types=['首航與開幕|首航与开幕|Launches','航線與城市活動|航线与城市活动|Routes & events','美食與手信|美食与手信|Food & gifts','酒店禮遇|酒店礼遇|Hotel offers','小鎮與日常|小镇与日常|Local life','酒莊與餐桌|酒庄与餐桌|Food & wine','建築與家居|建筑与家居|Homes','古堡時光|古堡时光|At the hotel']
const picks=['airmacau-singapore-launch-full','mitco-cycling','garden'].map(id=>films.find(f=>f.k===id))
const pics=['inner-harbour','italy','pousada']
const names=['澳門航空 · 新加坡首航|澳门航空 · 新加坡首航|Air Macau · Singapore launch','MITCO · 騎車穿過阿布魯佐|MITCO · 骑车穿过阿布鲁佐|MITCO · Cycling in Abruzzo','古堡酒店 · 濠江暮色|古堡酒店 · 濠江暮色|São Tiago · Harbour dusk']
const filters=[-1,-1,-1]
function preview(n){
 feature=(n+3)%3
 $('.foot .small').textContent='0'+(feature+1)+' / 03'
 $('#choice').textContent=t(names[feature])
 $('picture source').srcset='images/'+['harbour-mobile','italy','pousada'][feature]+'.webp'
 $('picture img').src='images/'+pics[feature]+'.webp'
}
$('#left').onclick=()=>preview(feature-1)
$('#right').onclick=()=>preview(feature+1)
$('#play').onclick=()=>play(picks,feature)
const card=f=>'<article><button class="card" data-id="'+f.k+'"><span class="thumb"><img loading="lazy" decoding="async" src="'+f.img+'" alt=""><span class="circle"><span class="tri"></span></span><time>'+f.duration+'</time></span><strong>'+t(f.title)+'</strong></button>'+(f.ig?'<a class="ig" href="'+f.ig+'" target="_blank" rel="noopener noreferrer">'+t('Instagram 原帖 ↗|Instagram 原帖 ↗|Instagram ↗')+'</a>':'')+'</article>'
function render(i){
 const [id,brand,heading,groups]=clients[i], box=$('#'+id)
 const items=films.filter(f=>groups.includes(f.g)), active=filters[i], list=items.filter(f=>active===-1||active===f.g)
 const subtitle=lang===2?['Macao','MITCO','Macao'][i]:brand
 box.innerHTML='<div class="sectionTitle"><div><div class="small">0'+(i+1)+' <i></i> '+subtitle+'</div><h2>'+t(heading)+'</h2></div><div class="total">'+String(items.length).padStart(2,'0')+' <span>FILMS</span></div></div>'+
 (groups.length>1?'<div class="filters">'+[-1,...groups].map(g=>'<button data-group="'+g+'" aria-pressed="'+(active===g)+'">'+t(g===-1?'全部|全部|All':types[g])+'</button>').join('')+'</div>':'')+
 groups.filter(g=>g===active||active===-1).map(g=>'<div class="group">'+(groups.length>1&&active===-1?'<h3>'+t(types[g])+'</h3>':'')+'<div class="grid g'+g+'">'+items.filter(f=>f.g===g).map(card).join('')+'</div></div>').join('')+
 (i===1?'<div class="social"><a href="https://www.instagram.com/mitco_macau/" target="_blank" rel="noopener noreferrer">MITCO Instagram ↗</a><a href="https://xhslink.cn/o/3FndvONtkC5" target="_blank" rel="noopener noreferrer">'+t('小紅書主頁 ↗|小红书主页 ↗|Xiaohongshu ↗')+'</a></div>':'')
 box.querySelectorAll('[data-group]').forEach(btn=>btn.onclick=()=>{filters[i]=Number(btn.dataset.group);render(i);box.querySelector('[aria-pressed=true]').focus({preventScroll:true})})
 box.querySelectorAll('.card').forEach(btn=>btn.onclick=()=>play(list,list.findIndex(f=>f.k===btn.dataset.id)))
}
$('#gallery').innerHTML=clients.map(c=>'<section id="'+c[0]+'"></section>').join('')
function translate(i){
 lang=i; document.documentElement.lang=['zh-Hant','zh-Hans','en'][lang]
 $$('.langs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));document.title=$('h1').textContent
 preview(feature);clients.forEach((_,idx)=>render(idx))
}
$$('.langs button').forEach((b,i)=>b.onclick=()=>translate(i))
const modal=$('dialog'), video=$('video')
function play(arr,n){
 queue=arr; pos=(n+arr.length)%arr.length;const f=queue[pos]
 $('#series').textContent=clients.find(c=>c[3].includes(f.g))[1]
 $('#now').textContent=t(f.title)
 $('#count').textContent=(pos+1)+' / '+queue.length
 $('#post').hidden=!f.ig;$('#post').href=f.ig
 if(!modal.open)modal.showModal()
 $('#retry').hidden=true
 video.poster=f.img;video.src='films/'+f.k+'.mp4';$('#retry').href=video.src
 video.play().catch(e=>{if(e.name!=='AbortError'&&e.name!=='NotAllowedError')$('#retry').hidden=false})
}
video.onerror=()=>{if(video.hasAttribute('src'))$('#retry').hidden=false}
$('#prev').onclick=()=>play(queue,pos-1)
$('#next').onclick=()=>play(queue,pos+1)
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
translate(0)
