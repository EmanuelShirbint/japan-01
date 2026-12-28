'use strict'
let days=[
['Нарита → Киото','Первый вечер в Киото','Путешествие начнётся в Нарите. Из аэропорта — на поезде через Токио в Киото. На первый вечер в плане только короткая прогулка по старой столице.','Киото','Переезд',0,0],
['Киото','Чай и искусство кюдо','Утром в планах дзадзэн и чай в Дайдзи-ин. Для портрета в храме я выбрал летнее кимоно и полосатую хакаму. После обеда меня ждёт индивидуальный урок кюдо.','Храм Дайдзи-ин','Традиции',0,0],
['Киото','Гион-мацури','Утро отведено праздничному шествию. Хочется разглядеть резьбу и тканые панно на огромных повозках. После полудня — свободное время в Киото.','Гион-мацури','Праздник',0,0],
['Киото','Киото в доспехах','В программе Kyoto Samurai Walk. Если останется время, прогулка продолжится в Фусими Инари, среди длинных рядов алых ворот тории.','Фусими Инари','Прогулка',0,0],
['Киото → Кавагутико','Из бамбуковой рощи к Фудзи','Если позволит погода, утром будем снимать в старинном саду и бамбуковой роще Арасиямы. Потом вернусь за багажом в Киото. Дальше в планах поезд до Мисимы и автобус к озеру Кавагутико.','Кавагутико','Фотосъёмка',1,1],
['Фудзи','Тропа Ёсида','От пятой станции поднимусь по тропе Ёсида к приюту на восьмой станции. Хочу провести на горе две ночи. Пока жду открытия бронирования.','Тропа Ёсида','Горы',1,1],
['Фудзи','День вершины','Надеюсь встретить рассвет у кратера Фудзи. Если погода и состояние тропы позволят, пройду по краю кратера до Кэнгаминэ. Если в приюте получится остаться только на одну ночь, спущусь к озеру в тот же день.','Фудзи','Восхождение',1,1],
['Фудзи → Кисо','Спуск в долину Кисо','После Фудзи путь лежит через Оцуки и Мацумото в Кисо-Фукусиму. В гостинице в долине подтвердили, что можно приехать и поздно вечером. Утром отсюда отправлюсь к Онтакэ.','Кисо-Фукусима','Переезд',8,2],
['Онтакэ','Вулкан Онтакэ','От Кисо-Фукусимы до канатной дороги, затем пешком по каменным гребням Онтакэ. Цель — Кэнгаминэ. Маршрут будет зависеть от того, какие участки откроют летом. Горная съёмка пока предварительная.','Онтакэ','Восхождение',2,2],
['Кисо → Омати','К Северным Альпам','Из долины Кисо через Мацумото — в Синано-Омати. Если останется время, по пути загляну в Нараи на старом тракте Накасэндо. Переночую у станции, откуда утром отправляется автобус в Огидзаву.','Омати','Переезд',9,3],
['Татэяма','Через Куробэ к Муродо','Из Огидзавы Альпийский маршрут ведёт через плотину Куробэ к плато Муродо. Хочу остаться наверху, чтобы увидеть закат у озера Микуригаикэ и закончить день в горячем источнике.','Муродо','Горы',3,3],
['Татэяма → Тояма','К святилищу на Ояме','С плато Муродо планирую подняться к святилищу на вершине Ояма. После спуска продолжу путь по Альпийскому маршруту до Тоямы. Утром отсюда поеду к деревням Гокаямы.','Ояма','Восхождение',3,3],
['Айнокура → Огимати','Деревни под соломенными крышами','Днём прогуляюсь по Айнокуре среди домов гассё-дзукури с крутыми соломенными крышами. После обеда поеду в Огимати. До ужина хочу успеть в онсэн с видом на реку Сё, а вечером пройду к трём домам, где начнётся утренняя съёмка.','Айнокура','Архитектура',4,4],
['Сиракава-го → Канадзава','Три дома в Огимати','Съёмка в Огимати подтверждена. Начнём у трёх домов среди рисовых полей. Затем в планах портреты в тёмно-синем кимоно внутри старинного дома и вид на деревню со смотровой площадки Сирояма. После обеда — автобус в Канадзаву.','Сиракава-го','Фотосъёмка',4,4],
['Эйхэйдзи','Тишина монастыря','Из Канадзавы — в храмовый комплекс Эйхэйдзи. В программе вечерняя практика дзадзэн и монастырская кухня сёдзин-рёри.','Эйхэйдзи','Традиции',11,6],
['Эйхэйдзи → Канадзава','Утренняя служба','День начинается со службы в храме. После завтрака — дорога обратно в Канадзаву и свободный вечер.','Канадзава','Традиции',10,5],
['Канадзава','День перед Хакусаном','День без дальних переездов. Можно пройтись по старым кварталам Канадзавы, сделать несколько портретов и подготовиться к Хакусану.','Канадзава','Прогулка',10,5],
['Хакусан','Тропа от Бэттодэай','Из Канадзавы поеду к началу тропы в Бэттодэай. На подъём до Муродо на склоне Хакусана отвёл целый день. Здесь планирую переночевать, чтобы утром выйти к вершине. На случай перемены погоды за мной остаётся номер в Канадзаве.','Хакусан','Горы',6,7],
['Хакусан → Канадзава','На вершину Хакусана','Второй день на Хакусане отведён выходу на вершину. После спуска через Бэттодэай — возвращение в Канадзаву.','Хакусан','Восхождение',6,7],
['Канадзава','Пауза в маршруте','Запасной день после Хакусана. Если погода не изменит планы, можно провести его в городе перед длинной дорогой на север.','Канадзава','Отдых',10,5],
['Канадзава → Цуруока','На север Хонсю','Из Канадзавы путь лежит на север Хонсю, в Цуруоку. Перед паломничеством по Дэва Сандзан хочу провести два вечера среди рисовых полей Сёнай.','Цуруока','Переезд',12,8],
['Цуруока','Накануне паломничества','Спокойный день в Цуруоке для подготовки к переходу через Хагуро, Гассан и Юдоно.','Цуруока','Отдых',12,8],
['Хагуро','Кедровая аллея Хагуро','Подъём по каменной лестнице среди старых кедров. На пути — деревянная пятиярусная пагода, а в конце дня запланирована ночь у храма.','Хагуро','Паломничество',5,9],
['Гассан → Юдоно','Переход через Гассан','От восьмой станции тропа поднимается на Гассан, пятую вершину путешествия. Затем предстоит спуск к Юдоно. Я планирую пройти этот горный этап с местным индивидуальным гидом и обратился напрямую в ассоциацию гидов Гассана, без туроператора. Подтверждения пока нет. Маршрут зависит от погоды и состояния тропы; у святилища Юдоно планирую две ночи.','Гассан','Восхождение',7,9],
['Юдоно','День у святилища','После длинного горного перехода — день у святилища Юдоно и отдых перед выходом из гор.','Юдоно','Паломничество',13,9],
['Юдоно → Цуруока','Из гор в город','Пеший участок по старой дороге Рокудзюригоэ закончится в Тасоминке. Если успею до закрытия, заеду в храм Дайнитибо. Иначе поеду прямо в Цуруоку, к утреннему поезду на юг.','Цуруока','Переезд',12,8],
['Цуруока → Токио','Последние портреты в кимоно','Поездом через Ниигату в Токио. Для последних портретов в кимоно я выбрал зелёные аллеи Камакуры. Если останется время, продолжу съёмку вечером в Асакусе. Договорённости с фотографами пока нет.','Токио','Фотосъёмка',14,10],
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
const stays=[["отель в центре Киото","hotel in central Kyoto"],["отель в центре Киото","hotel in central Kyoto"],["отель в центре Киото","hotel in central Kyoto"],["отель в центре Киото","hotel in central Kyoto"],["гостиница у станции Кавагутико","hotel near Kawaguchiko Station"],["горный приют на тропе Ёсида","mountain hut on the Yoshida Trail"],["приют на Фудзи или гостиница у озера","hut on Mount Fuji or a hotel by the lake"],["гостиница в Кисо-Фукусиме","inn in Kiso-Fukushima"],["гостиница в Кисо-Фукусиме","inn in Kiso-Fukushima"],["отель у станции Синано-Омати","hotel by Shinano-Omachi Station"],["горный приют с онсэном на плато Муродо","mountain lodge with a hot spring on the Murodo Plateau"],["отель у вокзала Тоямы","hotel by Toyama Station"],["дом гассё-дзукури у ручья в Огимати","traditional thatched house by a stream in Ogimachi"],["отель в Канадзаве","hotel in Kanazawa"],["гостевой дом при храме Эйхэйдзи","temple lodging at Eiheiji"],["отель в Канадзаве","hotel in Kanazawa"],["отель в Канадзаве","hotel in Kanazawa"],["горный приют на Хакусане","mountain lodge on Hakusan"],["отель в Канадзаве","hotel in Kanazawa"],["отель в Канадзаве","hotel in Kanazawa"],["отель среди рисовых полей Сёнай","hotel among the rice fields of Shonai"],["отель среди рисовых полей Сёнай","hotel among the rice fields of Shonai"],["паломнический дом при храме на Хагуро","pilgrim lodging at the shrine on Mount Haguro"],["паломнический приют у святилища Юдоно","pilgrim lodge near Yudono shrine"],["паломнический приют у святилища Юдоно","pilgrim lodge near Yudono shrine"],["отель у станции Цуруока","hotel near Tsuruoka Station"],["отель в Асакусе","hotel in Asakusa"],["",""]]
// Day numbers follow the public itinerary, counting the arrival day as day one.
const confirmedNights=new Set([1,2,3,4,8,9,10,12,14,15,16,17,19,20,27])
function overnightLabel(n){
 if(confirmedNights.has(n+1)) return en?'Overnight stay confirmed':'Ночлег подтверждён'
 if(n===12) return en?'Awaiting confirmation':'Жду подтверждения ночлега'
 return en?'Planned overnight stay':'Ночлег в планах'
}
function villageNotes(n){
 if(n===12) return {
  url:'https://www.goyomon.burari.biz/sub01.html',
  label:en?'Inside a house in Ainokura':'Дом в Айнокуре изнутри'
 }
 if(n===13) return {
  url:'https://shirakawa-go.gr.jp/',
  label:en?'Shirakawa-go tourism':'Сайт Сиракава-го'
 }
 return {}
}
// Planned walking stages only; transport elevation changes are excluded.
const walkingStages={
 "3": [
  "Если останется время, пройдусь по храмовым тропам Фусими Инари. Набор и спуск высоты, а также протяжённость прогулки будут зависеть от выбранного маршрута.",
  "If time permits, I’ll walk along the shrine trails at Fushimi Inari. Elevation gain, descent and walking distance will depend on the route I choose."
 ],
 "5": [
  "Начну подъём на Фудзи с пятой станции на высоте 2 305 м и поднимусь до приюта на высоте около 3 100 м, если удастся подтвердить ночлег. Минимальный набор высоты составит около 795 м. Суммарный набор, спуск и длину пешего участка ещё предстоит уточнить.",
  "I’ll begin climbing Fuji from the fifth station at 2,305 m and hike up to the hut at about 3,100 m, if the overnight stay is confirmed. The minimum elevation gain will be about 795 m. Cumulative ascent, descent and walking distance are still to be confirmed.",
  [
   "https://www.fujisan-climb.jp/en/comparison-of-routes/",
   "https://en.fujiyoshida.net/spot/index.php?p=276"
  ]
 ],
 "6": [
  "Из приюта на высоте около 3 100 м поднимусь на вершину Фудзи, Кэнгаминэ, на высоте 3 776 м. Если вернусь в приют, минимальный набор и спуск составят по 676 м. Если спущусь сразу до пятой станции на высоте 2 305 м, минимальный спуск составит 1 471 м. Суммарный набор, спуск и километраж зависят от ночлега и обхода кратера.",
  "I’ll climb from the hut at about 3,100 m to Kengamine, the summit of Fuji, at 3,776 m. If I return to the hut, the minimum ascent and descent will each be about 676 m. If I descend directly to the fifth station at 2,305 m, the minimum descent will be 1,471 m. Cumulative ascent, descent and distance depend on lodging and whether I walk around the crater.",
  [
   "https://www.fujisan-climb.jp/en/comparison-of-routes/",
   "https://en.fujiyoshida.net/spot/index.php?p=276"
  ]
 ],
 "7": [
  "Если проведу вторую ночь на Фудзи, утром спущусь из приюта на высоте около 3 100 м до пятой станции на высоте 2 305 м. Перепад высот при спуске составит около 795 м; суммарный набор, спуск и дистанцию уточню после выбора маршрута. Если спущусь накануне, горного перехода в этот день не будет.",
  "If I spend a second night on Fuji, I’ll descend in the morning from the hut at about 3,100 m to the fifth station at 2,305 m. The net elevation loss will be about 795 m; cumulative ascent, descent and distance will be confirmed once the route is chosen. If I descend the previous day, there will be no mountain hike today.",
  [
   "https://www.fujisan-climb.jp/en/comparison-of-routes/",
   "https://en.fujiyoshida.net/spot/index.php?p=276"
  ]
 ],
 "8": [
  "От верхней станции канатной дороги Иимори на высоте 2 150 м поднимусь на вершину Онтакэ, Кэнгаминэ, на высоте 3 067 м, а затем спущусь обратно к станции. Суммарный набор и спуск высоты составят примерно по 1 030 м. Общая протяжённость пешего маршрута — 7,8 км, если тропа будет открыта.",
  "I’ll start at the upper Iimori ropeway station at 2,150 m, climb to Kengamine, the summit of Ontake at 3,067 m, and descend back to the station. Cumulative ascent and descent will each be about 1,030 m. The total walking distance will be 7.8 km, subject to trail access.",
  [
   "https://thejapanalps.com/route/mt-ontake/route-01/"
  ]
 ],
 "10": [
  "Поднимусь на плато Муродо на высоту 2 450 м на транспорте. Пешком планирую прогуляться у озера; набор, спуск и протяжённость этой прогулки пока не рассчитаны.",
  "I’ll travel up to the Murodo Plateau at 2,450 m by transport. I plan to walk by the lake; elevation gain, descent and distance for that walk have not yet been calculated."
 ],
 "11": [
  "Начну пеший подъём от терминала Муродо на высоте 2 450 м, поднимусь к святилищу на вершине Ояма на высоте 3 003 м и спущусь обратно к терминалу. Суммарный набор высоты составит 590 м, спуск — 590 м, а общая протяжённость пешего маршрута — 5,8 км, без учёта подхода от приюта.",
  "I’ll start walking from Murodo Terminal at 2,450 m, climb to the shrine on the summit of Oyama at 3,003 m and descend back to the terminal. Cumulative ascent will be 590 m, descent 590 m, and total walking distance 5.8 km, excluding the approach from the lodge.",
  [
   "https://www.pref.toyama.jp/documents/8174/01399294r08.pdf"
  ]
 ],
 "17": [
  "Начну подъём на Хакусан от Бэттодэай на высоте 1 260 м и по тропе Сабо Синдо поднимусь до горного приюта Муродо на высоте 2 445 м. Суммарный набор высоты составит 1 223 м, спуск по пути — 38 м. За день пройду 5,4 км.",
  "I’ll begin climbing Hakusan at Bettodeai at 1,260 m and follow the Sabo Shindo Trail to the Murodo mountain lodge at 2,445 m. Cumulative ascent will be 1,223 m and descent along the way 38 m. I’ll walk 5.4 km that day.",
  [
   "https://www.pref.ishikawa.lg.jp/hakusan/tozaninf/documents/5detailedsectionlist.pdf"
  ]
 ],
 "18": [
  "Утром поднимусь из Муродо на высоте 2 445 м на вершину Хакусана, Годзэнгаминэ, высотой 2 702 м. Затем через Муродо спущусь по тропе Сабо Синдо до Бэттодэай на высоте 1 260 м. Суммарный набор высоты составит 295 м, спуск — 1 480 м, а общая протяжённость пешего маршрута — 7,7 км.",
  "In the morning I’ll climb from Murodo at 2,445 m to Gozengamine, the summit of Hakusan at 2,702 m. I’ll then descend via Murodo and the Sabo Shindo Trail to Bettodeai at 1,260 m. Cumulative ascent will be 295 m, descent 1,480 m, and total walking distance 7.7 km.",
  [
   "https://www.pref.ishikawa.lg.jp/hakusan/tozaninf/documents/5detailedsectionlist.pdf"
  ]
 ],
 "22": [
  "От ворот Дзуйсинмон поднимусь по каменной лестнице из 2 446 ступеней к вершине Хагуро на высоте 414 м. По данным туристического бюро, перепад высот составляет около 310 м, а протяжённость маршрута — 3,5 км. Точный суммарный набор и спуск не опубликованы.",
  "I’ll climb from Zuishinmon Gate up the 2,446 stone steps to the summit of Haguro at 414 m. According to the tourist office, the elevation change is about 310 m and the walking distance is 3.5 km. Exact cumulative ascent and descent are not published.",
  [
   "https://www.tsuruokacity.com/spot/7630"
  ]
 ],
 "23": [
  "Начну восхождение на Гассан с восьмой станции на высоте около 1 470 м и поднимусь на вершину высотой 1 984 м. После этого спущусь к Сэнниндзава у подножия Юдоно на высоту около 900 м. За весь день суммарный набор высоты составит примерно 550 м, спуск — 1 050 м. Общая протяжённость пешего маршрута — 10,5 км.",
  "I’ll start climbing Gassan from the eighth station at about 1,470 m and reach the summit at 1,984 m. I’ll then descend to Senninzawa at the foot of Yudono, at about 900 m. Over the day, cumulative ascent will be about 550 m and descent about 1,050 m. The total walking distance will be 10.5 km.",
  [
   "https://www.tsuruokacity.com/document/resources/dewasanzan_pdf/gassan/ENG.pdf"
  ]
 ],
 "24": [
  "Проведу день у святилища Юдоно без запланированного восхождения. Набор, спуск и протяжённость пешего маршрута будут зависеть от согласованной программы.",
  "I’ll spend the day at Yudono Shrine with no planned summit hike. Elevation gain, descent and walking distance will depend on the confirmed programme."
 ],
 "25": [
  "От Юдоно отправлюсь пешком по старой паломнической дороге Рокудзюригоэ до Тасоминка. Общая протяжённость пешего участка составит около 9 км, а перепад высот вниз — около 660 м. Точный суммарный набор и спуск не опубликованы.",
  "I’ll walk from Yudono along the old Rokujurigoe pilgrimage road to Tasominka. The total walking distance will be about 9 km, with a net elevation loss of about 660 m. Exact cumulative ascent and descent are not published.",
  [
   "https://www.asahi-kankou.jp/pdf/course05-2.pdf"
  ]
 ]
}
function walkingStage(n){
 const stage=walkingStages[n]
 if(!stage) return ''
 const sources=(stage[2]||[]).map((url,i)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${en?'Source':'Источник'}${stage[2].length>1?' '+(i+1):''}</a>`).join(' · ')
 return `<p><strong>${en?'Walking route ·':'Пеший маршрут ·'}</strong> ${stage[en?1:0]}${sources?' · '+sources:''}</p>`
}
function showDay(n){
 const {url,label}=villageNotes(n)
 const visit=url?`<a target="_blank" rel="noopener noreferrer" href="${url}">${label}</a>`:''
 index=n
 const [title,name,body,where,type,p,m]=days[n]
 const peak=summits.findIndex(row=>row[2]===n)
 const chips=days.map((d,i)=>`<a href="${byDay(i)}" aria-label="${fmt(i)} · ${d[0]}" ${n===i?'aria-current="date"':''}><span>${fmt(i,{weekday:'short'})}</span><strong>${short(i)}</strong></a>`).join('')
 content.innerHTML=`<div class="heading"><h2>${en?'Daily itinerary':'Маршрут по дням'}</h2><div class="pager"><span>${en?'Day':'День'} ${n+1} ${en?'of':'из'} 28</span><button aria-label="${en?'Previous day':'Предыдущий день'}" ${!n?'disabled':''} id="prev">${prev}</button><button aria-label="${en?'Next day':'Следующий день'}" ${n===27?'disabled':''} id="next">${next}</button></div></div>
 <div class="rail">${chips}</div>
 <article class="story">${photo(p,n)}<div class="storycopy"><div class="meta">${fmt(n)} · ${type}</div><h2>${name}</h2><div class="city">${pin}${title}${peak<0?'':' · '+elevation(peak)}</div><p>${body}</p>${walkingStage(n)}${stays[n][0]?`<p><strong>${overnightLabel(n)} ·</strong> ${stays[n][en?1:0]}</p>`:''}<div class="links"><a href="${linkToMap(m)}">${en?'View on route map':'На схеме маршрута'}</a><a target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where+(en?', Japan':', Япония'))}">${en?'Google Maps':'Google Карты'}</a>${visit}</div></div></article>`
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
["Kyoto","Tea and the art of kyudo","I’m hoping to start the day with seated meditation and tea at Daiji-in. I’ve chosen a summer kimono and striped hakama for a portrait at the temple. In the afternoon I have a private kyudo lesson.","Daiji-in Temple","Traditions"],
["Kyoto","Gion Matsuri","The morning is set aside for the festival procession and a close look at the carvings and woven panels on the great floats. The afternoon is free to explore Kyoto.","Gion Matsuri","Festival"],
["Kyoto","A walk through Kyoto in armour","The day starts with the Kyoto Samurai Walk. If time permits, the walk continues through the long rows of vermilion torii gates at Fushimi Inari.","Fushimi Inari","Walking"],
["Kyoto → Kawaguchiko","From bamboo groves to Mount Fuji","Weather permitting, the morning is reserved for portraits in a historic garden and a bamboo grove in Arashiyama. I’ll return to central Kyoto for my bags, then take the train to Mishima and a bus to Lake Kawaguchiko.","Kawaguchiko","Photography"],
["Mount Fuji","The Yoshida Trail","From the fifth station I’ll follow the Yoshida Trail to a hut at the eighth station. I’m hoping to spend two nights on the mountain once reservations open.","Yoshida Trail","Mountains"],
["Mount Fuji","Summit day","I hope to see the sun rise over Fuji’s crater. If the weather and trail conditions allow, I’ll follow the rim to Kengamine. If a second night in the hut isn’t possible, I’ll descend to the lake the same day.","Mount Fuji","Ascent"],
["Mount Fuji → Kiso","Down to the Kiso Valley","From Fuji I’ll travel via Otsuki and Matsumoto to Kiso-Fukushima. The inn in the valley has confirmed that a late arrival is possible. The next morning I’ll head for Mount Ontake.","Kiso-Fukushima","Travel"],
["Mount Ontake","The volcanic ridges of Ontake","From Kiso-Fukushima I’ll head for the ropeway, then follow the rocky ridges of Ontake towards Kengamine. The route depends on which sections open for summer. A mountain photo session is tentatively planned.","Mount Ontake","Ascent"],
["Kiso → Omachi","Towards the Northern Alps","From the Kiso Valley I’ll travel via Matsumoto to Shinano-Omachi. If there’s time, I’ll stop at Narai on the old Nakasendo road. I’ll stay near the station for the morning bus to Ogizawa.","Omachi","Travel"],
["Tateyama","Through Kurobe to Murodo","The Alpine Route leads from Ogizawa across Kurobe Dam to the Murodo Plateau. I’d like to stay high in the mountains, watch the sunset by Lake Mikurigaike and end the day in the hot spring.","Murodo","Mountains"],
["Tateyama → Toyama","The shrine on Mount Oyama","From the Murodo Plateau I plan to climb to the shrine on the summit of Oyama. Then I’ll follow the Alpine Route down to Toyama, ready to travel to the villages of Gokayama the next morning.","Mount Oyama Tateyama","Ascent"],
["Ainokura → Ogimachi","Villages under thatched roofs","I’ll spend the day among Ainokura’s steep thatched roofs, then take an afternoon bus to Ogimachi. I hope to visit the hot spring overlooking the Sho River before dinner. In the evening I’ll walk to the three houses where the next morning’s photo session begins.","Ainokura","Architecture"],
["Shirakawa-go → Kanazawa","Three houses in Ogimachi","The morning photo session in Ogimachi is confirmed. We’ll start by the three houses in the rice fields, then take portraits in a dark blue kimono inside a traditional home. After a view of the village from Shiroyama, I’ll catch the afternoon bus to Kanazawa.","Shirakawa-go","Photography"],
["Eiheiji","The quiet of the monastery","From Kanazawa, the journey continues to the temple complex at Eiheiji for evening zazen meditation and shojin ryori, traditional Buddhist cuisine.","Eiheiji","Traditions"],
["Eiheiji → Kanazawa","Morning service","The day starts with a temple service. After breakfast, it’s back to Kanazawa for a free evening.","Kanazawa","Traditions"],
["Kanazawa","A day before Hakusan","A day without long journeys. There’s time to walk through Kanazawa’s historic neighbourhoods, take some portraits and prepare for the climb up Hakusan.","Kanazawa","Walking"],
["Hakusan","The trail from Bettodeai","From Kanazawa I’ll head to the Bettodeai trailhead. I’ve set aside the day to climb to Murodo on Mount Hakusan, where I hope to spend the night before the summit walk. I’ve kept my room in Kanazawa in case the weather turns.","Mount Hakusan","Mountains"],
["Hakusan → Kanazawa","The summit of Hakusan","The second day on Hakusan is for the summit attempt, followed by the descent via Bettodeai and the journey back to Kanazawa.","Mount Hakusan","Ascent"],
["Kanazawa","A pause in Kanazawa","A spare day after Hakusan. If the weather holds, there’s time to explore the city before the long journey north.","Kanazawa","Rest"],
["Kanazawa → Tsuruoka","North across Honshu","From Kanazawa I’ll travel north to Tsuruoka. Before the pilgrimage through the three mountains of Dewa Sanzan, I hope to spend two evenings among the rice fields of the Shonai Plain.","Tsuruoka","Travel"],
["Tsuruoka","Before the pilgrimage","A quiet day in Tsuruoka to prepare for the journey across Haguro, Gassan and Yudono.","Tsuruoka","Rest"],
["Haguro","The cedar avenue of Haguro","Stone steps climb through ancient cedars past a wooden five-storey pagoda. The plan is to spend the night near the temple.","Mount Haguro","Pilgrimage"],
["Gassan → Yudono","Crossing Mount Gassan","From the eighth station the trail climbs to Mount Gassan, the fifth summit of the journey. From there I’ll descend towards Yudono. I intend to cross the mountain with a private local guide and have contacted the Gassan Guide Association directly, without a tour operator. Confirmation is pending. The route depends on weather and trail conditions; I hope to spend two nights near Yudono Shrine.","Mount Gassan","Ascent"],
["Yudono","A day at the shrine","After the long mountain crossing, a day at Yudono Shrine leaves time to rest before the walk out of the mountains.","Mount Yudono","Pilgrimage"],
["Yudono → Tsuruoka","Back to the city","My walk along the old Rokujurigoe road ends at Tasominka. If I arrive in time I’ll stop at Dainichibo Temple. Otherwise I’ll go straight to Tsuruoka for the morning train south.","Tsuruoka","Travel"],
["Tsuruoka → Tokyo","Final portraits in kimono","I’ll take the train via Niigata to Tokyo. My first choice for the final kimono portraits is the greenery of Kamakura. If time allows, I’ll continue in Asakusa in the evening. The photographers are still to be confirmed.","Tokyo","Photography"],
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
