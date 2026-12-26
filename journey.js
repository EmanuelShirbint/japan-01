'use strict'
let days=[
['Нарита → Киото','Первый вечер в Киото','Путешествие начнётся в Нарите. Из аэропорта — на поезде через Токио в Киото. На первый вечер в плане только короткая прогулка по старой столице.','Киото','Переезд',0,0],
['Киото','Чай и искусство кюдо','Утром планируется встреча в Дайдзи-ин, дзадзэн и чай. После обеда — индивидуальный урок кюдо. Для этого дня выбран летний комплект с полосатой хакамой.','Храм Дайдзи-ин','Традиции',0,0],
['Киото','Гион-мацури','Утро отведено праздничному шествию. Хочется разглядеть резьбу и тканые панно на огромных повозках. После полудня — свободное время в Киото.','Гион-мацури','Праздник',0,0],
['Киото','Киото в доспехах','В программе Kyoto Samurai Walk. Если останется время, прогулка продолжится в Фусими Инари, среди длинных рядов алых ворот тории.','Фусими Инари','Прогулка',0,0],
['Киото → Кавагутико','Из бамбуковой рощи к Фудзи','С утра — Арасияма и съёмка в историческом саду и бамбуковой роще, если позволит погода. Затем дорога к озеру Кавагутико у подножия Фудзи.','Кавагутико','Фотосъёмка',1,1],
['Фудзи','Тропа Ёсида','Первый горный этап. От пятой станции путь идёт по тропе Ёсида к высокогорному приюту. На Фудзи в плане две ночи.','Тропа Ёсида','Горы',1,1],
['Фудзи','День вершины','Главная цель дня — подняться к кромке кратера Фудзи и вернуться в приют. Время выхода зависит от условий на горе.','Фудзи','Восхождение',1,1],
['Фудзи → Кисо','Спуск в долину Кисо','После спуска с Фудзи дорога ведёт на запад, в Кисо-Фукусиму. Вечер в долине между горными хребтами перед выходом на Онтакэ.','Кисо-Фукусима','Переезд',8,2],
['Онтакэ','Вулкан Онтакэ','В плане — Кэнгаминэ и горная съёмка. В отличие от открытых склонов Фудзи, здесь в центре внимания каменные гребни и кратерные озёра.','Онтакэ','Восхождение',2,2],
['Кисо → Омати','К Северным Альпам','Из долины Кисо через Мацумото в Синано-Омати. Вечер оставлен для отдыха в онсэне перед пересечением Японских Альп.','Омати','Переезд',9,3],
['Татэяма','Через Куробэ к Муродо','Альпийский маршрут начинается в Огидзаве. Дальше — плотина Куробэ, горный транспорт и высокое плато Муродо.','Муродо','Горы',3,3],
['Татэяма → Тояма','К святилищу на Ояме','Планируется выход с плато Муродо на вершину Ояма в массиве Татэяма. После спуска маршрут продолжается в сторону Тоямы.','Ояма','Восхождение',3,3],
['Айнокура → Огимати','Деревни под соломенными крышами','Днём — прогулка по Айнокуре среди домов гассё-дзукури с крутыми соломенными крышами. Вечером — переезд в Огимати, чтобы утром дойти до места съёмки пешком.','Айнокура','Архитектура',4,4],
['Сиракава-го → Канадзава','Три дома в Огимати','Утренняя фотосессия в Огимати подтверждена. Начнём у трёх домов среди рисовых полей. Затем — портреты в тёмно-синем шёлковом кимоно в старинном доме и панорама деревни со смотровой площадки. После съёмки — в Канадзаву.','Сиракава-го','Фотосъёмка',4,4],
['Эйхэйдзи','Тишина монастыря','Из Канадзавы — в храмовый комплекс Эйхэйдзи. В программе вечерняя практика дзадзэн и монастырская кухня сёдзин-рёри.','Эйхэйдзи','Традиции',11,6],
['Эйхэйдзи → Канадзава','Утренняя служба','День начинается со службы в храме. После завтрака — дорога обратно в Канадзаву и свободный вечер.','Канадзава','Традиции',10,5],
['Канадзава','День перед Хакусаном','День без дальних переездов. Можно пройтись по старым кварталам Канадзавы, сделать несколько портретов и подготовиться к Хакусану.','Канадзава','Прогулка',10,5],
['Хакусан','Тропа от Бэттодэай','Из Канадзавы — к началу тропы в Бэттодэай. В планах подняться к Муродо на Хакусане и провести ночь в горах.','Хакусан','Горы',6,7],
['Хакусан → Канадзава','На вершину Хакусана','Второй день на Хакусане отведён выходу на вершину. После спуска через Бэттодэай — возвращение в Канадзаву.','Хакусан','Восхождение',6,7],
['Канадзава','Пауза в маршруте','Запасной день после Хакусана. Если погода не изменит планы, можно провести его в городе перед длинной дорогой на север.','Канадзава','Отдых',10,5],
['Канадзава → Цуруока','На север Хонсю','Переезд в Цуруоку. Впереди Дэва Сандзан — три священные горы Ямагаты, связанные паломническими тропами.','Цуруока','Переезд',12,8],
['Цуруока','Накануне паломничества','Спокойный день в Цуруоке для подготовки к переходу через Хагуро, Гассан и Юдоно.','Цуруока','Отдых',12,8],
['Хагуро','Кедровая аллея Хагуро','Подъём по каменной лестнице среди старых кедров. На пути — деревянная пятиярусная пагода, а в конце дня запланирована ночь у храма.','Хагуро','Паломничество',5,9],
['Гассан → Юдоно','Переход через Гассан','От восьмой станции намечено восхождение на Гассан, пятую вершину путешествия. Дальше тропа ведёт в сторону Юдоно.','Гассан','Восхождение',7,9],
['Юдоно','День у святилища','После длинного горного перехода — день у святилища Юдоно и отдых перед выходом из гор.','Юдоно','Паломничество',13,9],
['Юдоно → Цуруока','Из гор в город','Пеший участок до Тасоминка, затем возвращение в Цуруоку. Вечером — подготовка к дороге в столицу.','Цуруока','Переезд',12,8],
['Цуруока → Токио','Последние портреты в кимоно','Поезд через Ниигату в Токио. Если хватит времени, в планах съёмка в зелени Камакуры. Альтернативный вариант — Асакуса.','Токио','Фотосъёмка',14,10],
['Токио → Нарита','Возвращение домой','Последнее утро в Токио и переезд в Нариту. За четыре недели маршрут соединит Киото, пять гор, деревни Хонсю и храмы Дэва Сандзан.','Нарита','Переезд',15,11]
]
let summits=[['Фудзи','富士山',6],['Онтакэ','御嶽山',8],['Татэяма','立山',11],['Хакусан','白山',18],['Гассан','月山',23]]
let points=[['Киото',88,294,0],['Фудзи',398,281,6],['Кисо и Онтакэ',262,242,8],['Татэяма',317,148,11],['Сиракава-го',222,177,13],['Канадзава',174,108,16],['Эйхэйдзи',89,181,14],['Хакусан',159,237,18],['Цуруока',428,48,20],['Дэва Сандзан',535,98,23],['Токио',510,235,26],['Нарита',606,194,27]]
const heights=[3776,3067,3003,2702,1984]
const elevation=i=>(i===2?(en?'Oyama · ':'Ояма · '):'')+heights[i]+(en?' m':' м')
let routeDates=['15–19 июля','19–22 июля','22–24 июля','25–26 июля','27–28 июля','28 июля – 4 августа','29–30 июля','1–2 августа','4–6 и 9 августа','6–9 августа','10–11 августа','15 июля и 11 августа']
const content=document.getElementById('content')
const date=n=>new Date(Date.UTC(2027,6,15+n))
const fmt=(n,opts={day:'numeric',month:'long'})=>date(n).toLocaleDateString(en?'en-GB':'ru',{timeZone:'UTC',...opts})
const month=n=>en?(n<17?'Jul':'Aug'):(n<17?'июл':'авг')
const short=n=>date(n).getUTCDate()+' '+month(n)
const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
const next=icon('M9 5l7 7-7 7'),prev=icon('M15 5l-7 7 7 7')
const pin=icon('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0z M15 10a3 3 0 11-6 0 3 3 0 016 0')
let photoLabels=['Киото · Фусими Инари','Вид на Фудзи','Кратерное озеро Онтакэ','Татэяма · Муродо','Дома Сиракава-го','Дэва Сандзан · Хагуро','Хакусан · Годзэнгаминэ','Дэва Сандзан · Гассан','Кисо-Фукусима','Омати · Северные Альпы','Канадзава','Эйхэйдзи','Окрестности Цуруоки','Дэва Сандзан · Юдоно','Токио · Асакуса','Аэропорт Нарита']
const altRu=['Алые ворота тории в Киото','Фудзи и отражение горы в озере','Озеро в скалистом кратере Онтакэ','Озеро на плато Муродо в массиве Татэяма','Дома с соломенными крышами в Сиракава-го','Пагода Хагуро среди кедров','Хакусан. Вершина Годзэнгаминэ, бирюзовое кратерное озеро и альпийские цветы','Гассан. Пологая вершина, зелёные луга и пятна снега','Деревянные дома на реке в Кисо-Фукусиме','Поля Омати на фоне Северных Японских Альп','Старинная улица Канадзавы','Ворота монастыря Эйхэйдзи среди кедров','Рисовые поля около Цуруоки','Красные тории на пути к Юдоно','Вид на Токио из Асакусы на закате','Самолёт за окном терминала Нариты']
const altEn=['Vermilion torii gates in Kyoto','Mount Fuji reflected in a lake','Rocky crater lake on Mount Ontake','Lake on the Murodo Plateau in Tateyama','Thatched houses of Shirakawa-go','Haguro pagoda among cedars','Hakusan. Gozengamine peak, a turquoise crater lake and alpine flowers','Mount Gassan. Broad gentle summit, green meadows and patches of snow','Wooden houses on the river in Kiso-Fukushima','The Northern Japanese Alps above the fields of Omachi','Historic street in Kanazawa','Eiheiji temple gate surrounded by cedar trees','Rice fields near Tsuruoka','Red torii on the approach to Mount Yudono','Tokyo skyline from Asakusa at sunset','Aircraft seen from Narita Airport terminal']

const photo=(n,day)=>'<div class="image p'+n+'" role="img" aria-label="'+(en?'Illustration. ':'Иллюстрация. ')+(en?altEn:altRu)[n]+'"><span>'+(n===0&&(day===1||day===2)?(en?'Kyoto':'Киото'):n===4&&day===12?(en?'Gassho-zukuri houses':'Дома гассё-дзукури'):photoLabels[n])+'</span></div>'
const byDay=n=>'#day-'+(n+1)
const linkToMap=n=>'#map-'+n
let index=0
const stays=[["отель в центре Киото", "hotel in central Kyoto"], ["отель в центре Киото", "hotel in central Kyoto"], ["отель в центре Киото", "hotel in central Kyoto"], ["отель в центре Киото", "hotel in central Kyoto"], ["гостиница у подножия Фудзи", "hotel at the foot of Mount Fuji"], ["горный приют на тропе Ёсида", "mountain hut on the Yoshida Trail"], ["горный приют на тропе Ёсида", "mountain hut on the Yoshida Trail"], ["гостиница в Кисо-Фукусиме", "inn in Kiso-Fukushima"], ["гостиница в Кисо-Фукусиме", "inn in Kiso-Fukushima"], ["рёкан с онсэном в Омати", "onsen ryokan in Omachi"], ["горный приют на плато Муродо", "mountain lodge on the Murodo Plateau"], ["отель в Тояме", "hotel in Toyama"], ["дом гассё-дзукури в Огимати", "gassho-zukuri house in Ogimachi"], ["отель в Канадзаве", "hotel in Kanazawa"], ["монастырь Эйхэйдзи", "Eiheiji monastery"], ["отель в Канадзаве", "hotel in Kanazawa"], ["отель в Канадзаве", "hotel in Kanazawa"], ["горный приют на Хакусане", "mountain lodge on Hakusan"], ["отель в Канадзаве", "hotel in Kanazawa"], ["отель в Канадзаве", "hotel in Kanazawa"], ["отель в Цуруоке", "hotel in Tsuruoka"], ["отель в Цуруоке", "hotel in Tsuruoka"], ["паломнический дом при храме на Хагуро", "pilgrim lodging at the shrine on Mount Haguro"], ["паломнический приют у святилища Юдоно", "pilgrim lodge near Yudono shrine"], ["паломнический приют у святилища Юдоно", "pilgrim lodge near Yudono shrine"], ["отель в Цуруоке", "hotel in Tsuruoka"], ["отель в Токио", "hotel in Tokyo"], ["", ""]]
function villageNotes(n){
 if(n===12) return {
  note:en?'I’ve requested a room in Ogimachi for the night of 27 July and am waiting for confirmation.':'Отправил запрос на ночлег в Огимати с 27 на 28 июля. Жду подтверждения.',
  url:'https://www.goyomon.burari.biz/sub01.html',
  label:en?'What such a house looks like inside':'Как выглядит такой дом внутри'
 }
 if(n===13) return {
  url:'https://shirakawa-go.gr.jp/',
  label:en?'Shirakawa-go tourism':'Сайт Сиракава-го'
 }
 return {}
}
function showDay(n){
 const {note,url,label}=villageNotes(n)
 const visit=url?`<a target="_blank" rel="noopener noreferrer" href="${url}">${label}</a>`:''
 index=n
 const [title,name,body,where,type,p,m]=days[n]
 const peak=summits.findIndex(row=>row[2]===n)
 const chips=days.map((d,i)=>`<a href="${byDay(i)}" aria-label="${fmt(i)} · ${d[0]}" ${n===i?'aria-current="date"':''}><span>${fmt(i,{weekday:'short'})}</span><strong>${short(i)}</strong></a>`).join('')
 content.innerHTML=`<div class="heading"><h2>${en?'Daily itinerary':'Маршрут по дням'}</h2><div class="pager"><span>${en?'Day':'День'} ${n+1} ${en?'of':'из'} 28</span><button aria-label="${en?'Previous day':'Предыдущий день'}" ${!n?'disabled':''} id="prev">${prev}</button><button aria-label="${en?'Next day':'Следующий день'}" ${n===27?'disabled':''} id="next">${next}</button></div></div>
 <div class="rail">${chips}</div>
 <article class="story">${photo(p,n)}<div class="storycopy"><div class="meta">${fmt(n)} · ${type}</div><h2>${name}</h2><div class="city">${pin}${title}${peak<0?'':' · '+elevation(peak)}</div><p>${body}</p>${stays[n][0]?`<p><strong>${en?'Overnight':'Ночлег'}:</strong> ${stays[n][en?1:0]}</p>`:''}${note?`<p><strong>${note}</strong></p>`:''}<div class="links"><a href="${linkToMap(m)}">${en?'View on route map':'На схеме маршрута'}</a><a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where+(en?', Japan':', Япония'))}">${en?'Google Maps':'Google Карты'}</a>${visit}</div></div></article>`
 const rail=content.querySelector('.rail'),selected=rail.querySelector('[aria-current]')
 rail.scrollLeft=selected.offsetLeft-rail.clientWidth/2+selected.offsetWidth/2
 document.getElementById('prev').onclick=()=>location.hash=byDay(n-1)
 document.getElementById('next').onclick=()=>location.hash=byDay(n+1)
}
function mountains(){
 content.innerHTML='<div class="heading"><h2>'+(en?'Five sacred mountains':'Пять священных гор')+'</h2></div><div class="gallery">'+summits.map(([title,j,n],i)=>`<a href="${byDay(n)}">${photo(days[n][5])}<div class="body"><small>${fmt(n)} · ${elevation(i)}</small><h3>${title} <span lang="ja">${j}</span></h3><p>${days[n][2]}</p><b>${en?'View day':'Открыть день'}</b></div></a>`).join('')+'</div>'
}
function mapView(k){
 const [name,,,first]=points[k]
 const day=days[index][6]===k?index:first
 const origin=en?'Start / finish':'Старт / финиш'
 const label=(s,i)=>i===11?s+' · '+origin:(i+1)+' · '+s
 const positions=[[88,267],[399,313],[309,226,'start'],[345,154,'start'],[225,207],[174,79],[74,218],[158,273],[428,20],[562,102,'start'],[507,269],[600,134]]
 const markers=points.map(([s,x,y],i)=>{
  const [tx,ty,anchor='middle']=positions[i]
  const text=i===11?`<text x="${tx}" y="${ty}" class="route-name">${s}</text><text x="${tx}" y="${ty+27}" class="origin">${origin}</text>`:`<text class="route-label" x="${tx}" y="${ty}" text-anchor="${anchor}">${s}</text>`
  return `<a href="#map-${i}" aria-label="${label(s,i)}" class="${k===i?'highlight':''}"><circle cx="${x}" cy="${y}" r="15"/><text class="num" x="${x}" y="${y}">${i===11?'✈':i+1}</text>${text}</a>`
 }).join('')
 const legs=[
  ['M606 194 C655 355 368 344 240 338 Q104 333 88 294',[[540,315,163],[235,338,183]]],
  ['M88 294 L398 281',[[248,287,-2]]],
  ['M398 281 L262 242',[[333,262,196]]],
  ['M262 242 Q310 201 317 148',[[304,198,-59]]],
  ['M317 148 L222 177',[[269,162,163]]],
  ['M222 177 L174 108',[[198,142,235]]],
  ['M174 108 Q116 118 89 181 Q148 165 174 108',[[123,131,141],[144,150,-43]]],
  ['M174 108 Q113 181 159 237 Q159 176 174 108',[[140,188,84],[162,181,-84]]],
  ['M174 108 L428 48',[[303,78,-13]]],
  ['M428 48 Q501 36 535 98 Q471 110 428 48',[[493,55,24],[480,91,200]]],
  ['M428 48 Q445 160 510 235',[[464,162,63]]],
  ['M510 235 L606 194',[[557,215,-23]]]
 ]
 const tracks=legs.map(([d,tips])=>`<path class="track" d="${d}"/>`+tips.map(([x,y,r])=>`<path class="tip" transform="translate(${x} ${y}) rotate(${r})" d="M8 0 -7 -6 -4 0 -7 6Z"/>`).join('')).join('')
 content.innerHTML=`<div class="heading"><h2>${en?'Journey map':'Карта путешествия'}</h2></div>
 <div class="map"><div><svg class="geo" viewBox="0 0 690 373" role="group" aria-label="${en?'Stops on Honshu, approximate locations':'Примерное расположение остановок на Хонсю'}">
 <path class="land" d="M0 228 Q50 239 95 214L104 179 128 173 154 129 174 96 165 72 181 61 196 82 191 110 208 137 239 128 253 103 277 111 332 89 357 57 396 44 421 0H690V43L623 68 602 87 603 108 616 120 619 163 668 196 644 226 636 258 580 288 570 264 601 225 573 222 549 239 534 253 509 264 486 294 471 313 460 345 433 328 427 301 395 322 364 351 322 360 275 352 239 324 224 295 194 330 198 345 168 373H0Z"/>
 <path class="lake" d="M140 251q20-10 19 9l-30 27q-9-5 11-36"/><text class="water" x="69" y="55">${en?'Sea of Japan':'Японское море'}</text><text class="water" x="552" y="362">${en?'Pacific Ocean':'Тихий океан'}</text>
 ${tracks}${markers}</svg>
 <div class="stations">${points.map(([s],i)=>`<a class="${k===i?'chosen':''}" href="#map-${i}">${label(s,i)}</a>`).join('')}</div></div>
 <div class="selected">${photo(days[day][5])}<div class="body"><small>${routeDates[k]}</small><h3>${label(name,k)}</h3><p>${days[day][2]}</p><a href="${byDay(day)}">${en?'View day':'Открыть день'}</a></div></div></div><p class="caption">${en?'Schematic map, not to scale. Select a stop to explore this part of the journey. Arrows show the direction of travel.':'Схема без масштаба. Выбери точку, чтобы посмотреть этап поездки. Стрелки показывают направление движения.'}</p>`
}
function render(){
 const hash=location.hash,m=/^#map(?:-(\d+))?$/.exec(hash),d=/^#day-(\d+)$/.exec(hash)
 const page=hash==='#mountains'?'peaks':m?'atlas':'itin'
 document.querySelectorAll('nav a').forEach(a=>{if(a.id===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(page==='peaks')mountains()
 else if(m)mapView(points[+m[1]]?+m[1]:0)
 else showDay(d&&days[+d[1]-1]?+d[1]-1:0)
 document.getElementById('itin').href=byDay(index)
 if(window.scrollY>content.offsetTop)window.scrollTo(0,content.offsetTop-10)
}
window.addEventListener('hashchange',render)
const enDays=[
["Narita → Kyoto","First evening in Kyoto","The journey begins at Narita Airport. After a train ride through Tokyo to Kyoto, there’s time for a short evening walk in the old capital.","Kyoto","Travel"],
["Kyoto","Tea and the art of kyudo","The morning plan is to visit Daiji-in for seated meditation and tea. In the afternoon, a private kyudo lesson awaits. The outfit for the day is a lightweight summer ensemble with striped hakama.","Daiji-in Temple","Traditions"],
["Kyoto","Gion Matsuri","The morning is set aside for the festival procession and a close look at the carvings and woven panels on the great floats. The afternoon is free to explore Kyoto.","Gion Matsuri","Festival"],
["Kyoto","A walk through Kyoto in armour","The day starts with the Kyoto Samurai Walk. If time permits, the walk continues through the long rows of vermilion torii gates at Fushimi Inari.","Fushimi Inari","Walking"],
["Kyoto → Kawaguchiko","From bamboo groves to Mount Fuji","Weather permitting, the morning starts with a photo session in a historic garden and bamboo grove in Arashiyama. Then it’s on to Lake Kawaguchi at the foot of Mount Fuji.","Kawaguchiko","Photography"],
["Mount Fuji","The Yoshida Trail","The first mountain stage follows the Yoshida Trail from the fifth station to a mountain hut. The plan is to spend two nights on Fuji.","Yoshida Trail","Mountains"],
["Mount Fuji","Summit day","The goal is to reach the rim of Fuji’s crater and return to the hut. The start time depends on conditions on the mountain.","Mount Fuji","Ascent"],
["Mount Fuji → Kiso","Down to the Kiso Valley","After the descent, the route heads west to Kiso-Fukushima. An evening in the valley between mountain ranges offers a pause before Mount Ontake.","Kiso-Fukushima","Travel"],
["Mount Ontake","The volcanic ridges of Ontake","The aim is to reach Kengamine and photograph the mountain. After Fuji’s open slopes, the focus turns to rocky ridges and crater lakes.","Mount Ontake","Ascent"],
["Kiso → Omachi","Towards the Northern Alps","From the Kiso Valley, the route runs through Matsumoto to Shinano-Omachi. The evening is set aside for a soak in an onsen before crossing the Japanese Alps.","Omachi","Travel"],
["Tateyama","Through Kurobe to Murodo","The Alpine Route starts at Ogizawa and passes Kurobe Dam. A succession of mountain lifts and buses leads up to the Murodo Plateau.","Murodo","Mountains"],
["Tateyama → Toyama","The shrine on Mount Oyama","The plan is to climb from the Murodo Plateau to the summit of Oyama in the Tateyama range, then descend towards Toyama.","Mount Oyama Tateyama","Ascent"],
["Ainokura → Ogimachi","Villages under thatched roofs","A walk among the steep thatched roofs of Ainokura’s traditional gassho-zukuri houses. In the evening, I’ll head to Ogimachi so I can walk to the photo session the next morning.","Ainokura","Architecture"],
["Shirakawa-go → Kanazawa","Three houses in Ogimachi","The morning photo session in Ogimachi is confirmed. We’ll start by the three houses among the rice paddies, then take portraits in a deep navy silk kimono inside a traditional house. After a panoramic view from the village lookout, I’ll head to Kanazawa.","Shirakawa-go","Photography"],
["Eiheiji","The quiet of the monastery","From Kanazawa, the journey continues to the temple complex at Eiheiji for evening zazen meditation and shojin ryori, traditional Buddhist cuisine.","Eiheiji","Traditions"],
["Eiheiji → Kanazawa","Morning service","The day starts with a temple service. After breakfast, it’s back to Kanazawa for a free evening.","Kanazawa","Traditions"],
["Kanazawa","A day before Hakusan","A day without long journeys. There’s time to walk through Kanazawa’s historic neighbourhoods, take some portraits and prepare for the climb up Hakusan.","Kanazawa","Walking"],
["Hakusan","The trail from Bettodeai","From Kanazawa to the trailhead at Bettodeai. The plan is to climb to Murodo on Hakusan and spend the night in the mountains.","Mount Hakusan","Mountains"],
["Hakusan → Kanazawa","The summit of Hakusan","The second day on Hakusan is for the summit attempt, followed by the descent via Bettodeai and the journey back to Kanazawa.","Mount Hakusan","Ascent"],
["Kanazawa","A pause in Kanazawa","A spare day after Hakusan. If the weather holds, there’s time to explore the city before the long journey north.","Kanazawa","Rest"],
["Kanazawa → Tsuruoka","North across Honshu","The route continues to Tsuruoka, the gateway to Dewa Sanzan. Pilgrimage trails link the three sacred mountains of Yamagata.","Tsuruoka","Travel"],
["Tsuruoka","Before the pilgrimage","A quiet day in Tsuruoka to prepare for the journey across Haguro, Gassan and Yudono.","Tsuruoka","Rest"],
["Haguro","The cedar avenue of Haguro","Stone steps climb through ancient cedars past a wooden five-storey pagoda. The plan is to spend the night near the temple.","Mount Haguro","Pilgrimage"],
["Gassan → Yudono","Crossing Mount Gassan","The climb starts from the eighth station on Mount Gassan, the fifth summit of the trip. The trail then continues towards Yudono.","Mount Gassan","Ascent"],
["Yudono","A day at the shrine","After the long mountain crossing, a day at Yudono Shrine leaves time to rest before the walk out of the mountains.","Mount Yudono","Pilgrimage"],
["Yudono → Tsuruoka","Back to the city","The walking stage ends at Tasominka, followed by the journey to Tsuruoka. The evening is set aside for the trip to the capital the next morning.","Tsuruoka","Travel"],
["Tsuruoka → Tokyo","Final portraits in kimono","The train runs via Niigata to Tokyo. If time permits, the plan is a photo session among the greenery of Kamakura. Asakusa is the alternative.","Tokyo","Photography"],
["Tokyo → Narita","The journey home","One last morning in Tokyo before heading to Narita. Four weeks on the road will have brought together Kyoto, five mountains, the villages of Honshu and the temples of Dewa Sanzan.","Narita","Travel"]
]
const names=['Kyoto','Mount Fuji','Kiso & Ontake','Tateyama','Shirakawa-go','Kanazawa','Eiheiji','Hakusan','Tsuruoka','Dewa Sanzan','Tokyo','Narita']
const enRanges=['15–19 July','19–22 July','22–24 July','25–26 July','27–28 July','28 July – 4 August','29–30 July','1–2 August','4–6 and 9 August','6–9 August','10–11 August','15 July and 11 August']
const enPhotos=['Kyoto · Fushimi Inari','Mount Fuji','Ontake crater lake','Tateyama · Murodo','Shirakawa-go','Dewa Sanzan · Haguro','Hakusan · Gozengamine','Dewa Sanzan · Gassan','Kiso-Fukushima','Omachi · Northern Alps','Kanazawa','Eiheiji','Near Tsuruoka','Dewa Sanzan · Yudono','Tokyo · Asakusa','Narita Airport']
const enSummits=['Mount Fuji','Mount Ontake','Tateyama','Hakusan','Mount Gassan']
const labels=['Daily itinerary','Five mountains','Map','Five sacred mountains','Japan','15 July – 11 August 2027','Japan 01 · Guest view','Itinerary subject to change. Route illustrations generated with AI, flag photos are real.','Who is travelling','I’m Emanuel. I carried the flag of a multiple sclerosis centre up Kilimanjaro, Breithorn and Marmolada, on behalf of those who cannot climb themselves.','Among the yamabushi, Japan’s mountain ascetics, the ascent is called 入峰, “entering the mountain”. That is why I am going: five sacred mountains, temples, meditation and prayer. Last come the three mountains of Dewa Sanzan: the present, death and rebirth.','A climber comes back with a summit.\nA pilgrim comes back changed.']
const langNodes=['#itin','#peaks','#atlas','.kicker','h1','.dates','footer span:first-child','footer span:last-child','.about h2','#who1','#who2','#who3'].map(q=>Array.from(document.querySelector(q).childNodes).find(n=>n.nodeType===3&&n.textContent.trim()))
const ruLabels=langNodes.map(x=>x.nodeValue)
const pref='japan01.language'
let en=false
const ruDays=days,ruSummits=summits,ruPoints=points,ruRanges=routeDates,ruPhotos=photoLabels
function localize(language,remember=false){
 en=language==='en'
 document.documentElement.lang=en?'en':'ru'
 document.title=en?'Japan 01 · Five sacred mountains':'Japan 01 · Пять священных гор'
 langNodes.forEach((node,i)=>node.nodeValue=en?labels[i]:ruLabels[i])
 days=en?enDays.map((row,i)=>row.concat(ruDays[i].slice(5))):ruDays
 summits=en?ruSummits.map((s,i)=>[enSummits[i],...s.slice(1)]):ruSummits
 points=en?ruPoints.map((p,i)=>[names[i],...p.slice(1)]):ruPoints
 routeDates=en?enRanges:ruRanges
 photoLabels=en?enPhotos:ruPhotos
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)))
 try{localStorage.setItem(pref,language)}catch{}
 if(remember){const u=new URL(location.href);u.searchParams.set('lang',language);try{history.replaceState(null,'',u)}catch{}}
 render()
}
function init(){
 let stored
 try{stored=localStorage.getItem(pref)}catch{}
 const lang=new URL(location.href).searchParams.get('lang')||stored
 localize(lang==='en'?'en':'ru')
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>localize(b.dataset.lang,true))
window.addEventListener('popstate',init)
init()
