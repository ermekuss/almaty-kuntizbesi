(() => {
"use strict";
const KK = window.ALMATY_DATA, R = window.ALMATY_RU, $ = s => document.querySelector(s), main = $("#main");
const pl = (n,a,b,c) => n%10===1&&n%100!==11 ? a : n%10>1&&n%10<5&&(n%100<10||n%100>20) ? b : c;
const da = t => t.endsWith("30") ? "да" : "де";

/* ---------- екі тіл: қазақша және орысша ---------- */
const TX = {
kk:{
 title:"Алматы күнтізбесі", about:"Бүгін Алматыда қайда баруға болады: жастар, мәдениет және спорт іс-шаралары бір күнтізбеде.", home:"Алматы күнтізбесі, басты бет", skip:"Іс-шараларға өту", demo:"Демо нұсқа", nav:"Бөлімдер", lang:"Сайт тілі",
 tabs:{day:"Бүгін",week:"Апта",month:"Ай",year:"Жыл",sources:"Дереккөздер"}, dir:"Бағыт", every:"Барлығы", kids:"Отбасылық", area:"Аудан", areas:"Барлық аудан", dlg:"Іс-шара туралы",
 foot1:"<b>«Алматы күнтізбесі»</b> – жеке бастамамен жасалған демо нұсқа, ол ресми ресурс емес.", foot2:"Әр іс-шараның дереккөзі оның сипаттамасында көрсетілген. Уақыты мен бағасы өзгеруі мүмкін, сондықтан барар алдында дереккөзден нақтылап алыңыз.",
 MON:["қаңтар","ақпан","наурыз","сәуір","мамыр","маусым","шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"],
 NOM:["Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым","Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"],
 MS:["Қаң","Ақп","Нау","Сәу","Мам","Мау","Шіл","Там","Қыр","Қаз","Қар","Жел"],
 DOW:["жексенбі","дүйсенбі","сейсенбі","сәрсенбі","бейсенбі","жұма","сенбі"], DS:["Жс","Дс","Сс","Ср","Бс","Жм","Сн"],
 CAT:{youth:"Жастар",culture:"Мәдениет",sport:"Спорт"}, KIND:{official:"Ресми көздер",culture:"Театрлар, музейлер, галереялар",youth:"Жастар, білім және волонтерлік",sport:"Спорт федерациялары, лигалар және ұйымдастырушылар",ticket:"Билет және афиша қызметтері",media:"Қалалық және спорт БАҚ"},
 WAIT:{window:"Күні нақтыланады",yearly:"Жыл сайынғы, күні жарияланбаған",plan:"Жоспарда, күні жарияланбаған"}, MK:{h:"Мемлекеттік мереке",d:"Атаулы күн",j:"Мерейтой"},
 dist:d=>d+" ауданы", opt:d=>d, y:"ж.", yw:"жыл", from:n=>n+"\u00a0₸-ден", ask:"Бағасын нақтылаңыз", free:"Тегін",
 until:k=>`${+k.slice(8)} ${["қаңтарға","ақпанға","наурызға","сәуірге","мамырға","маусымға","шілдеге","тамызға","қыркүйекке","қазанға","қарашаға","желтоқсанға"][+k.slice(5,7)-1]} дейін`,
 n:n=>`${n} іс-шара`, big:n=>`${n} ірі іс-шара`, prevW:"Алдыңғы апта", nextW:"Келесі апта", prevM:"Алдыңғы ай", nextM:"Келесі ай",
 other:"Басқа күндері", map:"Картадан көру", open:"Ашық", live:"Қазір өтіп жатыр", past:"Өтіп кетті", wTime:"Уақыты нақтыланады", wPlace:"Орны нақтыланады", wBoth:"Орны мен уақыты нақтыланады", rowT:r=>r+", уақыты нақтыланады",
 hours:"Жұмыс уақыты", window:"Аралығы", term:"Мерзімі", src:"Дереккөз", src1:"дереккөз", ics:"Күнтізбеге қосу", share:"Бөлісу", hol:"мемлекеттік мереке",
 none:(w,o,f)=>`${w} бекітілген іс-шара әзірге жоқ.${o?` Күні бойы ашық орындар: ${o}, оның ішінде тегіні: ${f}.`:""}`,
 sum:(w,n,t,o,f)=>`${w} ${n} іс-шара өтеді${t?`, алғашқысы ${t}-${da(t)} басталады`:""}.${o?` Күні бойы ашық тағы ${o} орын бар.`:""}${f?` Тегін кіруге болатыны: ${f}.`:""}`,
 inToday:"Бүгін қалада", inTmr:"Ертең қалада", inDay:"Бұл күні қалада", dToday:"Бүгін Алматыда", dDay:"Алматыда", allDay:"Күні бойы ашық",
 noF:"Таңдалған сүзгіге сай уақыты белгіленген іс-шара жоқ.", no:"Бұл күнге бекітілген іс-шара әзірге жоқ.", seeOpen:"Күні бойы ашық орындарды қараңыз.", next:"Келесісі", reset:"Сүзгіні тазарту", prog:"Күн бағдарламасы", soon:"Күні нақтыланады",
 rev:"Күн шолуы", revT:d=>`${d} күнінің барлық іс-шарасы бір хабарламада: Telegram немесе WhatsApp арқылы жіберуге дайын.`, revB:"Шолуды көшіру", now:", бүгін", noneW:"Бекітілген іс-шара жоқ.", days:"Атаулы күндер",
 openM:"Ай күнтізбесін ашу", noM:"Бұл айға іс-шара әзірге жарияланбаған.", more:x=>`Театр, концерт, матч және басқа ${x} іс-шара`,
 rulesT:"Іріктеу ережесі", rules:["Әр іс-шарада дереккөзге тікелей сілтеме болады. Сілтемесі жоқ хабарлама күнтізбеге кірмейді.","Мәліметтер әртүрлі болса, ресми көз бен өткізу орнының сайты басым саналады, айырмашылығы іс-шара сипаттамасында жазылады.","«Тегін» белгісі кіру тегін екені дереккөзде айтылған немесе алаң көпшілікке ашық болғанда ғана қойылады.","Орны немесе уақыты жарияланбаған іс-шараға «Орны нақтыланады» не «Уақыты нақтыланады» белгісі қойылады.","Нақты күні жарияланбаған іс-шара «Күні нақтыланады» бөлімінде тұрады және күндік санаққа кірмейді. Жыл сайынғы іс-шараның мерзімі 2026 жылғы күндерімен берілген.","Мерейтойлар туған немесе құрылған күн бойынша есептелген. Оларға арналған іс-шаралар жарияланғанда бөлек қосылады."],
 leadW:"Шың неғұрлым биік болса, сол күні іс-шара соғұрлым көп. Күнді басып, толығырақ қараңыз.", h1M:"Ай жоспары", leadM:"Күнді таңдаңыз, сол күнгі барлық іс-шара ашылады.", leadY:"Жылдың ірі іс-шаралары. Шың неғұрлым биік болса, сол айға белгіленген іс-шара соғұрлым көп.", leadS:"Күнтізбе осы көздердегі ашық хабарландырулардан жиналады.",
 a11y:"Нашар көретіндерге", a11yT:"Нашар көретіндерге арналған нұсқа", fsz:"Қаріп өлшемі", fs:["Қалыпты","Үлкен","Өте үлкен"], th:"Түс схемасы", ths:["Қалыпты","Ақ фонда қара мәтін","Қара фонда сары мәтін"], img:"Суреттер", imgs:["Көрсету","Жасыру"], sp:"Әріп аралығы", sps:["Қалыпты","Кең"], back:"Қалыпты нұсқаға қайту", filt:"Сүзгілер",
 found:n=>`Табылды: ${n} іс-шара`, leadW2:"Күнді таңдаңыз, сол күннің іс-шаралары ашылады.", leadY2:"Жылдың ірі іс-шаралары айлар бойынша.", ridgeW:"Апта күндері", ridgeY:"Жыл айлары", today:"бүгін", cats:a=>a.map(([c,x])=>`${CAT[c].toLowerCase()}: ${x}`).join(", "),
 icsOk:"Күнтізбе файлы жүктелді", shareOk:"Іс-шара туралы мәтін көшірілді", revOk:"Шолу көшірілді", close:"Жабу",
 upd:(u,h,a,b)=>`Соңғы жаңарту: ${u}, ${h}. Кезең: ${a} – ${b}`
},
ru:{
 title:"Календарь Алматы", about:"Куда сходить в Алматы сегодня: события для молодежи, культура и спорт в одном календаре.", home:"Календарь Алматы, главная страница", skip:"Перейти к событиям", demo:"Демоверсия", nav:"Разделы", lang:"Язык сайта",
 tabs:{day:"Сегодня",week:"Неделя",month:"Месяц",year:"Год",sources:"Источники"}, dir:"Направление", every:"Все", kids:"С детьми", area:"Район", areas:"Все районы", dlg:"О событии",
 foot1:"<b>Календарь Алматы</b> – демоверсия в рамках личной инициативы, официальным ресурсом не является.", foot2:"Источник каждого события указан в карточке. Время и цена могут измениться, проверьте их в источнике перед посещением.",
 MON:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
 NOM:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],
 MS:["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],
 DOW:["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"], DS:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],
 CAT:{youth:"Молодежь",culture:"Культура",sport:"Спорт"}, KIND:{official:"Официальные источники",culture:"Театры, музеи, галереи",youth:"Молодежь, образование и волонтерство",sport:"Спортивные федерации, лиги и организаторы",ticket:"Билетные сервисы и афиши",media:"Городские и спортивные СМИ"},
 WAIT:{window:"День уточняется",yearly:"Ежегодное, дата не объявлена",plan:"В планах, дата не объявлена"}, MK:{h:"Государственный праздник",d:"Памятная дата",j:"Юбилей"},
 dist:d=>DR[d]+" район", opt:d=>DR[d], y:"г.", yw:"год", from:n=>"от "+n+"\u00a0₸", ask:"Цену уточняйте", free:"Бесплатно",
 until:k=>"до "+fmt(k),
 n:n=>`${n} ${pl(n,"событие","события","событий")}`, big:n=>`${n} ${pl(n,"крупное событие","крупных события","крупных событий")}`, prevW:"Предыдущая неделя", nextW:"Следующая неделя", prevM:"Предыдущий месяц", nextM:"Следующий месяц",
 other:"Другие даты", map:"На карте", open:"Открыто", live:"Идет сейчас", past:"Прошло", wTime:"Время уточняется", wPlace:"Место уточняется", wBoth:"Место и время уточняются", rowT:r=>r+", время уточняется",
 hours:"Время работы", window:"Период", term:"Срок", src:"Источник", src1:"источник", ics:"В мой календарь", share:"Поделиться", hol:"государственный праздник",
 none:(w,o,f)=>`${w} пока нет утвержденных событий.${o?` Мест, открытых весь день: ${o}, из них бесплатных: ${f}.`:""}`,
 sum:(w,n,t,o,f)=>`${w} ${TX.ru.n(n)}${t?`, первое начинается в ${t}`:""}.${o?` Еще ${o} ${pl(o,"место открыто","места открыты","мест открыто")} весь день.`:""}${f?` Бесплатных: ${f}.`:""}`,
 inToday:"Сегодня в городе", inTmr:"Завтра в городе", inDay:"В этот день в городе", dToday:"Сегодня в Алматы", dDay:"В Алматы", allDay:"Открыто весь день",
 noF:"По выбранному фильтру событий с точным временем нет.", no:"На этот день утвержденных событий пока нет.", seeOpen:"Посмотрите места, открытые весь день.", next:"Следующее", reset:"Сбросить фильтр", prog:"Программа дня", soon:"День уточняется",
 rev:"Обзор дня", revT:d=>`Все события за ${d} в одном сообщении: готово для отправки в Telegram или WhatsApp.`, revB:"Скопировать обзор", now:", сегодня", noneW:"Утвержденных событий нет.", days:"Памятные даты",
 openM:"Открыть календарь месяца", noM:"На этот месяц события пока не объявлены.", more:x=>`Театр, концерты, матчи: еще ${TX.ru.n(x)}`,
 rulesT:"Правила отбора", rules:["У каждого события есть прямая ссылка на источник. Сообщения без ссылки в календарь не попадают.","Если данные расходятся, приоритет у официального источника и сайта площадки, а расхождение указывается в карточке.","Отметка «Бесплатно» ставится, только если о свободном входе сказано в источнике или площадка открыта для всех.","Если место или время не объявлены, событие получает отметку «Место уточняется» или «Время уточняется».","События без точной даты стоят в разделе «День уточняется» и не входят в подсчет по дням. Сроки ежегодных событий даны по датам 2026 года.","Юбилеи рассчитаны по дате рождения или основания. Мероприятия к ним добавляются отдельно, когда их объявят."],
 leadW:"Чем выше вершина, тем больше событий в этот день. Нажмите на день, чтобы увидеть подробности.", h1M:"План на месяц", leadM:"Выберите день, и откроются все его события.", leadY:"Крупные события года. Чем выше вершина, тем больше событий намечено на этот месяц.", leadS:"Календарь собирается из открытых объявлений этих источников.",
 a11y:"Для слабовидящих", a11yT:"Версия для слабовидящих", fsz:"Размер шрифта", fs:["Обычный","Крупный","Очень крупный"], th:"Цвет", ths:["Обычный","Черным по белому","Желтым по черному"], img:"Изображения", imgs:["Показывать","Скрыть"], sp:"Интервал", sps:["Обычный","Увеличенный"], back:"Вернуть обычную версию", filt:"Фильтры",
 found:n=>`Найдено: ${TX.ru.n(n)}`, leadW2:"Выберите день, и откроются его события.", leadY2:"Крупные события года по месяцам.", ridgeW:"Дни недели", ridgeY:"Месяцы года", today:"сегодня", cats:a=>a.map(([c,x])=>`${CAT[c].toLowerCase()}: ${x}`).join(", "),
 icsOk:"Файл для календаря загружен", shareOk:"Текст о событии скопирован", revOk:"Обзор скопирован", close:"Закрыть",
 upd:(u,h,a,b)=>`Последнее обновление: ${u}, ${h}. Период: ${a} – ${b}`
}};
const DR = {"Алатау":"Алатауский","Алмалы":"Алмалинский","Әуезов":"Ауэзовский","Бостандық":"Бостандыкский","Жетісу":"Жетысуский","Медеу":"Медеуский","Наурызбай":"Наурызбайский","Түрксіб":"Турксибский"};
/* орысша деректер: аудармасы data/ru.js файлынан алынады */
const ruUrl = u => u.replace("ticketon.kz/kz/","ticketon.kz/").replace("https://www.almaty.art/","https://www.almaty.art/ru/").replace(/(\/press\/(?:news|events)\/1\?lang=)kk$/,"$1ru");
const ruItem = e => { const {h,...x}=R.e[e.id]||{}; return {...e,...x,...(h?{on:{...e.on,h}}:{}),src:e.src.map(([n,u])=>[R.s[n]||n,ruUrl(u)])}; };
const RU = {...KK, events:KK.events.map(ruItem), plans:KK.plans.map(ruItem), marks:KK.marks.map(m=>({...m,t:R.m[m.t]||m.t,u:ruUrl(m.u)})), notices:{...KK.notices,...R.n}, venues:Object.fromEntries(Object.entries(KK.venues).map(([k,v])=>[k,{...v,...R.v[k]}])), sources:KK.sources.map(s=>({...s,...R.p[s.u],u:ruUrl(s.u)}))};
let LANG, X, D, MON, MS, DOW, DS, CAT, KIND, WAIT, MK;
function setLang(l){ LANG=l; X=TX[l]; D=l==="ru"?RU:KK; ({MON,MS,DOW,DS,CAT,KIND,WAIT,MK}=X); }
const saved = () => { try { return localStorage.getItem("til"); } catch { return null; } };
setLang((new URLSearchParams(location.search).get("lang")||saved())==="ru" ? "ru" : "kk");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* орысша мәтіндегі қазақша атаулар экраннан оқу бағдарламасы дұрыс айтуы үшін lang="kk" белгісімен беріледі */
const T = s => LANG==="ru" ? esc(s).replace(/«[^«»]*[әғқңөұүһіӘҒҚҢӨҰҮҺІ][^«»]*»/g, m=>`<span lang="kk">${m}</span>`) : esc(s);
const ct = e => `<span class="ct">${CAT[e.c]}</span>, `;

/* ---------- күндер: барлық есеп Алматы уақытымен (UTC+5) ---------- */
const key = d => d.toISOString().slice(0,10);
const at = k => new Date(k + "T00:00:00Z");
const add = (k,n) => { const d = at(k); d.setUTCDate(d.getUTCDate()+n); return key(d); };
const wd = k => at(k).getUTCDay();
const monday = k => add(k, -((wd(k)+6)%7));
const fmt = k => `${+k.slice(8)} ${MON[+k.slice(5,7)-1]}`;
const q = new URLSearchParams(location.search);
const nowAlm = () => q.get("now") ? new Date(q.get("now")+":00Z") : new Date(Date.now()+5*36e5);
const today = () => key(nowAlm());
const clock = () => nowAlm().toISOString().slice(11,16);
const [MIN,MAX] = KK.range, YEAR = MAX.slice(0,4);
const yr = k => k.slice(0,4)===today().slice(0,4) ? "" : k.slice(0,4);
const span = ([a,b]) => a===b ? fmt(a) : a.slice(0,7)===b.slice(0,7) ? `${+a.slice(8)}-${fmt(b)}` : `${fmt(a)} – ${fmt(b)}`;
const clamp = k => k < MIN ? MIN : k > MAX ? MAX : k;

/* ---------- күй ---------- */
const S = {view:"day", day:clamp(today()), month:clamp(today()).slice(0,7), cat:"", free:false, kids:false, d:""};
const pass = e => (!S.cat || e.c===S.cat) && (!S.free || e.free) && (!S.kids || e.kids) && (!S.d || D.venues[e.v].d===S.d);
const timed = k => { const o=[]; for (const e of D.events) if (e.s && e.s[k] && pass(e)) o.push(e); return o.sort((a,b)=>a.s[k][0].localeCompare(b.s[k][0])); };
const multi = k => D.events.filter(e => e.r && e.r[0]<=k && k<=e.r[1] && pass(e));
const main_ = k => [...timed(k), ...multi(k)];
const windows = k => D.plans.filter(e => e.w && e.w[0]<=k && k<=e.w[1] && pass(e));
const marks = (a,b=a) => D.marks.filter(m => m.d<=b && a<=(m.to||m.d));
const openOn = k => D.events.filter(e => e.on && e.on.from<=k && k<=e.on.to && !(e.on.off||[]).includes(wd(k)) && pass(e));
const cost = e => e.price ? X.from(e.price.toLocaleString("ru-RU").replace(/\s/g,"\u00a0")) : X.ask;
const price = e => e.st ? "" : e.pt ? esc(e.pt) : e.free ? `<span class="tag">${X.free}</span>` : e.price ? X.from(e.price.toLocaleString("ru-RU").replace(/\s/g,"\u00a0")) : X.ask;

/* ---------- графика: алма ішіндегі белгі және Алатау сілемі ---------- */
const G = {
 music:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 theatre:'<path d="M4 5h16M5 5c0 6 1 9 3 14M5 5c4 2 6 6 6 9M19 5c0 6-1 9-3 14M19 5c-4 2-6 6-6 9"/>',
 opera:'<path d="M12 3.500v0M12 6.500c-2 3-5 4-8 4M12 6.500c2 3 5 4 8 4M12 6.500V13M12 13c-4 0-6 2-6 2 4 1.500 8 1.500 12 0 0 0-2-2-6-2zM11 15.500V21M13.500 15.500 16 20"/><circle cx="12" cy="4" r="1.500"/>',
 art:'<path d="M4 5h16v13H4zM4 15l4.500-5 3.500 4 2.500-2.500L20 16"/>',
 hockey:'<path d="M15 3 9.500 16.500c-.4 1-1.200 1.500-2.500 1.500H3.500v-3H7"/><path d="M14 18.500h6"/>',
 skate:'<path d="M7 4v8l9 1.500c1.500.3 2 1.500 2 3H6V4zM5 20h14M8 16.500V20M15 16.500V20"/>',
 tree:'<path d="M12 3 7.500 9H10l-4 5h4l-4.500 5h13L14 14h4l-4-5h2.500zM12 19v2.500"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>',
 rock:'<path d="M13.500 2.500 6 13.500h5L10 21.500 18 10h-5z"/>',
 hub:'<circle cx="8" cy="8" r="2.700"/><circle cx="16.500" cy="9" r="2.200"/><path d="M3 19c0-3.500 2-5.500 5-5.500s5 2 5 5.500M14.500 14c3.500-.5 6 1.500 6 5"/>',
 ball:'<circle cx="12" cy="12" r="8.500"/><path d="m12 8 3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 3.500V8M20 10l-4.200.8M17 19l-2.700-3.800M7 19l2.700-3.800M4 10l4.200.8"/>',
 volley:'<circle cx="12" cy="12" r="8.500"/><path d="M12 12c0-3.500 1.500-6.500 4-8M12 12c3-1.800 6.300-2 9-.8M12 12c3 1.700 4.800 4.500 5 7.500M12 12c0 3.500-1.500 6.500-4 8M12 12c-3 1.800-6.300 2-9 .8M12 12C9 10.300 7.200 7.500 7 4.500"/>',
 circus:'<path d="M12 4 3.500 11.500h17zM5.500 11.500V20h13v-8.500M12 11.500c-1 4-2 6-3 8.500M12 11.500c1 4 2 6 3 8.500M12 4V2"/>',
 laugh:'<circle cx="12" cy="12" r="8.500"/><path d="M7.500 13h9c-.3 2.800-2 4.500-4.500 4.500S7.800 15.800 7.500 13zM8 9.500l1.500-1 1.500 1M13 9.500l1.500-1 1.500 1"/>',
 puppet:'<path d="M5 3h14M8 3v7M16 3v7M12 3v3"/><circle cx="12" cy="9" r="3"/><path d="M8 10l2 4h4l2-4M10 14l-1 7M14 14l1 7"/>',
 peak:'<path d="M3 20 10 7l4 6 2-2.500L21 20zM10 7V2.500l5 1.800-5 1.700"/>',
 run:'<circle cx="14.500" cy="4.500" r="1.800"/><path d="M6 10l4-2.500 3.500 1.500-2.500 5 3.500 2.500V21M11 14l-2 4H5M13.500 9l2 2.500h3.500"/>',
 bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.500-7h6L18 16M9.500 9l3 7H6M12.500 16l3-7M15.500 9l-.7-2.500H17M8 7h3"/>',
 car:'<path d="M3.500 16.500v-4l2-1 2-4h8l3 4 2 1v4zM5.500 11.500h13"/><circle cx="7.500" cy="17" r="1.800"/><circle cx="16.500" cy="17" r="1.800"/>',
 tennis:'<ellipse cx="10" cy="9" rx="5.500" ry="6.500" transform="rotate(-35 10 9)"/><path d="M14 14.500 19.500 21M7 5l6.500 8M5.500 9l5 6M10 3.500l5 6"/><circle cx="19" cy="6" r="1.700"/>',
 belt:'<path d="M3 8.500h18v4H3zM9.500 7.500h5v6h-5zM10.500 13.500 7 20.500M13.500 13.500l3.500 7"/>',
 book:'<path d="M12 6.500C9.500 4.700 6.500 4.500 3.500 5v13c3-.5 6-.3 8.500 1.500 2.500-1.800 5.500-2 8.500-1.500V5c-3-.5-6-.3-8.500 1.500zM12 6.500v13"/>',
 globe:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c-5 5-5 12 0 17M12 3.500c5 5 5 12 0 17"/>',
 chip:'<rect x="6.500" y="6.500" width="11" height="11" rx="1.500"/><path d="M10 10h4v4h-4zM9.500 6.500v-3M14.500 6.500v-3M9.500 20.500v-3M14.500 20.500v-3M6.500 9.500h-3M6.500 14.500h-3M20.500 9.500h-3M20.500 14.500h-3"/>',
 tulip:'<path d="M7 4.500c0 6 1.500 8.500 5 8.500s5-2.500 5-8.500L14.500 7 12 3.500 9.500 7zM12 13v8M12 19.500c-3.500 0-5-1.500-5.500-4.500M12 19.500c3.500 0 5-1.500 5.500-4.500"/>',
 tool:'<path d="M14 7.500a4 4 0 0 1 5.300-3.800L16.800 6.200l1 1.900 1.900.2 1-1.900A4 4 0 0 1 15 10.500L7.500 19a2 2 0 0 1-3-3z"/>',
 film:'<path d="M3.500 10h17v10h-17zM3.500 10l16.500-4M7.500 9l-1-3.200M12 8l-1-3.200M16.500 7l-1-3.200M3.500 10l-.8-3.200 16.500-4 .8 3.200"/>',
 fair:'<path d="M12 8.500c-1.300-1.500-3.500-1.700-5-.6-2.200 1.700-2.300 5-.6 8.100 1.400 2.500 3.300 3.700 5.600 2.700 2.300 1 4.200-.2 5.600-2.700 1.700-3.100 1.600-6.400-.6-8.100-1.500-1.100-3.700-.9-5 .6zM12 8.500c0-2 .8-3.700 2.600-4.500"/>',
 lab:'<path d="M10 3h4M10.500 3v6L5 18.500c-.6 1.200.2 2.500 1.500 2.500h11c1.300 0 2.100-1.300 1.500-2.500L13.500 9V3M7.500 15.500h9"/>'
};
const apple = (e,cls="") => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#apple"/><g transform="translate(26 33) scale(2)" fill="none" stroke="var(--glyph,#fff)" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">${G[e.g]||G.music}</g></svg>`;
const rnd = s => { let h=2166136261; for (const c of s) h=Math.imul(h^c.charCodeAt(0),16777619); return () => { h=Math.imul(h^h>>>15,2246822507); h=Math.imul(h^h>>>13,3266489909); return ((h^=h>>>16)>>>0)/4294967296; }; };
function art(e){
  const r = rnd(e.id), W=160, H=170, line=(y,a,n)=>{ let p=`M-5 ${H+5}V${y}`; for(let i=0;i<=n;i++){ const x=i*W/n; p+=`L${x.toFixed(0)} ${(y-(i%2? a*(.55+r()*.6) : -a*.15*r())).toFixed(0)}`; } return p+`L${W+5} ${H+5}z`; };
  return `<svg class="pic" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--r)" opacity=".6" d="${line(138,34,5)}"/><path fill="var(--r)" d="${line(154,30,6)}"/></svg>${apple(e,"fruit")}`;
}

/* ---------- апта сілемі: әр шың – бір күн, биіктігі – іс-шара саны ---------- */
function ridge(){
  const el=$("#ridge"), W=el.clientWidth, H=el.clientHeight, small=W<720, year=S.view==="year", m=monday(S.day);
  const days=year?MS.map((_,i)=>`${YEAR}-${String(i+1).padStart(2,"0")}`):[...Array(7)].map((_,i)=>add(m,i)), out=k=>!year&&(k<MIN||k>MAX);
  const n=days.map(k=>out(k)?0:year?program(k).length:main_(k).length), top=Math.max(6,...n), base=H, cw=W/days.length;
  const lo=small?92:104, hi=H-(small?106:74);
  let far="", r=rnd("alatau"); { let p=`M0 ${H}V${H-96}`; const N=small?9:17; for(let i=0;i<=N;i++) p+=`L${(i*W/N).toFixed(1)} ${(H-(i%2?118+r()*46:92+r()*18)).toFixed(1)}`; far=`<path fill="#CFE0EB" d="${p}V${H}z"/>`; }
  const pk=days.map((k,i)=>({k,i,h:lo+(hi-lo)*n[i]/top,cx:(i+.5)*cw}));
  const draw=p=>{ const R=rnd("t"+p.i), sel=p.k===S.day&&S.view==="day", all=S.view!=="day", y=base-p.h, w=cw*((year?1.15:.86)+.1*R()), x=p.cx, past=p.k<today().slice(0,p.k.length);
    const c1=sel||all?"var(--deep)":past||out(p.k)?"#C2D6E3":"var(--rock)", c2=sel||all?"var(--deep2)":past||out(p.k)?"#AFC8D8":"var(--rock2)";
    const L=[[x-w*.3,y+p.h*(.36+.05*R())],[x-w*.52,y+p.h*(.55+.05*R())],[x-w,base]], Q=[[x+w*.26,y+p.h*(.33+.06*R())],[x+w*.56,y+p.h*(.6+.05*R())],[x+w,base]];
    const mid=[[x+w*.05,y+p.h*.3],[x-w*.07,y+p.h*.52],[x+w*.12,y+p.h*.76],[x+w*.02,base]], P=a=>a.map(q=>q[0].toFixed(1)+" "+q[1].toFixed(1)).join("L");
    const s=.24, ty=y+p.h*s, lx=x-w*.3*p.h*s/(L[0][1]-y), rx=x+w*.26*p.h*s/(Q[0][1]-y), sp=rx-lx, z=(a,b)=>`L${(lx+sp*a).toFixed(1)} ${(ty+p.h*b).toFixed(1)}`;
    const snow=`M${x} ${y}L${lx.toFixed(1)} ${ty.toFixed(1)}${z(.24,-.045)}${z(.48,.05)}${z(.72,-.05)}L${rx.toFixed(1)} ${ty.toFixed(1)}z`;
    return `<g><path fill="${c1}" d="M${x} ${y}L${P(L)}L${x+w} ${base}L${P(Q.slice().reverse())}z"/><path fill="${c2}" d="M${x} ${y}L${P(mid)}L${P(Q.slice().reverse())}z"/><path fill="#fff" d="${snow}"/></g>`; };
  const order=[...pk].sort((a,b)=>(a.k===S.day)-(b.k===S.day)||b.h-a.h);
  const sel=pk.find(p=>p.k===S.day), old=el.querySelector(".mark"), pos=old&&[old.style.left,old.style.top];
  el.setAttribute("role","group"); el.setAttribute("aria-label",year?X.ridgeY:X.ridgeW);
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${far}${order.map(draw).join("")}</svg>`+
    pk.map(p=>year?`<button class="peak lit yr" style="left:${p.i*cw}px;width:${cw}px" data-ym="${p.k}"><span class="lab"><b aria-hidden="true">${MS[p.i]}</b><span class="vh">${X.NOM[p.i]},</span></span> <span class="num${n[p.i]?"":" z"}" style="top:${base-p.h-22}px">${n[p.i]}<i class="u"> ${X.big(n[p.i]).replace(/^\d+ /,"")}</i></span></button>`:`<button class="peak${S.view==="week"?" lit":""}" style="left:${p.i*cw}px;width:${cw}px" data-day="${p.k}" aria-pressed="${p.k===S.day&&S.view==="day"}" ${out(p.k)?"disabled":""}><span class="lab"><span aria-hidden="true">${DS[wd(p.k)]}</span><b>${+p.k.slice(8)}</b><span class="vh"> ${MON[+p.k.slice(5,7)-1]}, ${DOW[wd(p.k)]}${p.k===today()?", "+X.today:""},</span></span> <span class="num${n[p.i]?"":" z"}" style="top:${base-p.h-22}px">${n[p.i]}<i class="u"> ${X.n(n[p.i]).replace(/^\d+ /,"")}</i></span></button>`).join("")+
    (S.view==="day"?`<div class="mark" aria-hidden="true" style="left:${pos?pos[0]:sel.cx+"px"};top:${pos?pos[1]:base-sel.h+"px"}"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#apple"/></svg><b>${n[sel.i]}</b></div>`:"")+
    (year?"":`<button class="wk prev" data-week="-7" aria-label="${X.prevW}" ${m<=MIN?"disabled":""}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button class="wk next" data-week="7" aria-label="${X.nextW}" ${add(m,7)>MAX?"disabled":""}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>`);
  const mk=el.querySelector(".mark"); if(mk) requestAnimationFrame(()=>{ mk.style.left=sel.cx+"px"; mk.style.top=base-sel.h+"px"; });
}

/* ---------- карточка ---------- */
const later = (e,k) => { const ds=Object.keys(e.s||{}).filter(x=>x!==k&&x>=today()); return ds.length ? `<p class="more">${X.other}: ${[...new Set(ds.map(x=>x.slice(0,7)))].map(m=>ds.filter(x=>x.startsWith(m)).map(x=>+x.slice(8)).join(", ")+" "+MON[+m.slice(5)-1]).join("; ")}</p>` : ""; };
function card(e,k){
  const v=D.venues[e.v], ts=e.s?e.s[k]:null, isToday=k===today(), last=ts&&ts[ts.length-1], big=e.r?(e.r[0].slice(0,7)===e.r[1].slice(0,7)?[e.r[0]===e.r[1]?+e.r[0].slice(8):`${+e.r[0].slice(8)}-${+e.r[1].slice(8)}`,MON[+e.r[0].slice(5,7)-1]]:[fmt(e.r[0]),"– "+fmt(e.r[1])]):e.st?[MS[+e.mo.slice(5)-1]+(LANG==="kk"?".":""),e.mo.slice(0,4)]:null;
  const mins=t=>+t.slice(0,2)*60+ +t.slice(3), c=mins(clock());
  const past=(e.st?e.mo<today().slice(0,7):(e.r?e.r[1]:k)<today())||(isToday&&ts&&c>mins(last)+120), live=isToday&&ts&&ts.some(t=>c>=mins(t)&&c<=mins(t)+120);
  const map=v.a?`<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.m||[v.n,v.a!==v.n?v.a:"","Алматы"].filter(Boolean).join(", "))}" aria-label="${X.map}: ${esc(v.n)}">${X.map}</a>`:"";
  return `<article class="card ${e.c}${past?" past":""}" data-id="${e.id}">
  <div class="art">${art(e)}<div class="time">${ts?ts[0]:big?big[0]:X.open}${big?`<small>${big[1]}</small>`:ts&&ts.length>1?`<small>${ts.slice(1).join(", ")}</small>`:""}</div></div>
  <div class="in"><div class="meta"><span class="cat">${CAT[e.c]}</span>${live?`<span class="state">${X.live}</span>`:past?`<span class="state">${X.past}</span>`:""}${e.st?`<span class="tag wait">${WAIT[e.st]}</span>`:e.r&&!past?`<span class="tag wait">${e.tbc?X.wBoth:X.wTime}</span>`:e.tbc?`<span class="tag wait">${X.wPlace}</span>`:""}${e.st?"":`<span>${price(e)}</span>`}${e.age?`<span>${e.age}</span>`:""}</div>
  <h3>${T(e.t)}</h3>
  <div class="where">${esc(v.n)}${v.a&&v.a!==v.n?`<br><span>${esc(v.a)}${v.d?`, ${X.dist(v.d)}`:""}</span>`:v.d?`<br><span>${X.dist(v.d)}</span>`:""}</div>
  ${e.on?`<div class="where"><span>${X.hours}: ${esc(e.on.h)}${e.on.to<MAX?`<br>${X.until(e.on.to)}`:""}</span></div>`:""}${e.st?`<div class="where"><span>${e.w?X.window:X.term}: ${esc(e.lab)}</span></div>`:""}
  <p class="desc">${T(e.desc)}</p>${e.note?`<p class="note">${T(e.note)}</p>`:""}${e.s?later(e,k):""}
  <div class="acts"><span class="src">${X.src}: ${e.src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(", ")}</span>
  ${(ts||e.r)&&!past?`<button class="lnk" data-ics="${e.id}" data-k="${k}" aria-label="${X.ics}: ${esc(e.t)}">${X.ics}</button>`:""}${map}<button class="lnk" data-share="${e.id}" data-k="${k}" aria-label="${X.share}: ${esc(e.t)}">${X.share}</button></div></div></article>`;
}
const row = (e,k) => `<button class="row ${e.c}" data-open="${e.id}" data-k="${k}"><span class="t">${e.s?e.s[k][0]:"–"}</span>${apple(e)}<span class="n"><b>${T(e.t)}</b><span>${ct(e)}${esc(D.venues[e.v].n)}${e.r?`. ${e.r[0]===e.r[1]?X.wTime:X.rowT(span(e.r))}`:""}</span></span><span class="p">${price(e)}</span></button>`;
const openRow = (e,k) => `<button class="open ${e.c}" data-open="${e.id}" data-k="${k}">${apple(e)}<span><b>${T(e.t)}</b><span>${ct(e)}${esc(D.venues[e.v].n)}<br>${esc(e.on.h)}</span>${e.free?`<span class="tag">${X.free}</span>`:""}</span></button>`;
const planRow = e => `<button class="open ${e.c}" data-open="${e.id}" data-k="${e.w?e.w[0]:e.mo+"-01"}">${apple(e)}<span><b>${T(e.t)}</b><span>${ct(e)}${esc(e.lab)}</span></span></button>`;
const markList = a => `<ul class="marks">${a.map(m=>`<li class="${m.k}"><b>${m.to?span([m.d,m.to]):fmt(m.d)}</b><span>${esc(m.t)}${m.k==="h"?` <i>${X.hol}</i>`:""} <a href="${esc(m.u)}" target="_blank" rel="noopener" aria-label="${X.src}: ${esc(m.t)}">${X.src1}</a></span></li>`).join("")}</ul>`;
/* жыл бағдарламасы: ірі іс-шаралар мен күні нақтыланатын жоспарлар */
const program = ym => {
  const o=[]; for(const e of D.events){ if(!e.key||!pass(e)) continue; const ds=e.s&&Object.keys(e.s).sort(), a=e.r?e.r[0]:ds?ds[0]:e.on.from<YEAR+"-01-01"?YEAR+"-01-01":e.on.from; if(a.slice(0,7)!==ym) continue; o.push({e,a,k:e.on?(clamp(today())>a?clamp(today()):add(a,1)):a,lab:e.r?span(e.r):ds?span([ds[0],ds[ds.length-1]]):X.until(e.on.to)}); }
  for(const e of D.plans) if(e.mo===ym&&pass(e)) o.push({e,a:e.w?e.w[0]:"9",k:e.w?e.w[0]:ym+"-01",lab:e.lab});
  return o.sort((x,y)=>x.a.localeCompare(y.a));
};
let CNT=0;
const filtered = () => S.cat||S.free||S.kids||S.d;

/* ---------- қысқаша шолу ---------- */
const all = (k,f) => { const s={...S}; Object.assign(S,{cat:"",free:false,kids:false,d:""}); const r=f(k); Object.assign(S,s); return r; };
function summary(k){
  const t=timed(k), m=multi(k), o=openOn(k), n=t.length+m.length, fr=[...t,...m,...o].filter(e=>e.free).length, w=k===today()?X.inToday:k===add(today(),1)?X.inTmr:X.inDay;
  return n ? X.sum(w,n,t.length?t[0].s[k][0]:"",o.length,fr) : X.none(w,o.length,o.filter(e=>e.free).length);
}
function digest(k){
  const t=all(k,main_), o=all(k,openOn), mk=marks(k), L=[`${k===today()?X.dToday:X.dDay}: ${fmt(k)}, ${DOW[wd(k)]}`,...mk.map(m=>`${MK[m.k]}: ${m.t}`),""];
  const p=e=>e.pt?e.pt:e.free?X.free:cost(e);
  for(const c of ["culture","sport","youth"]){ const a=t.filter(e=>e.c===c); if(!a.length) continue; L.push(CAT[c].toUpperCase()); for(const e of a) L.push(`${e.s?e.s[k].join(", "):span(e.r)} – ${e.t}. ${D.venues[e.v].n}. ${p(e)[0].toUpperCase()+p(e).slice(1).replace(/\u00a0/g," ")}.`,`${X.src}: ${e.src[0][1]}`); L.push(""); }
  if(o.length){ L.push(X.allDay.toUpperCase()); for(const e of o) L.push(`${e.t}. ${D.venues[e.v].n}${e.free?". "+X.free:""}.`); }
  return L.join("\n").trim();
}
const nextDay = k => { for(let d=add(k,1);d<=MAX;d=add(d,1)){ const a=main_(d); if(a.length) return [d,a[0]]; } };

/* ---------- көріністер ---------- */
function viewDay(){
  const k=S.day, t=main_(k), o=openOn(k), nt=D.notices[k], mk=marks(k), pw=windows(k), nx=t.length?null:nextDay(k);
  const empty=`<div class="empty"><p>${filtered()?X.noF:X.no} ${o.length?X.seeOpen:""}</p>${nx?`<button class="btn alt" data-day="${nx[0]}">${X.next}: ${fmt(nx[0])}, ${esc(nx[1].t)}</button> `:""}${filtered()?`<button class="btn" data-reset>${X.reset}</button>`:""}</div>`;
  CNT=t.length+o.length;
  main.innerHTML=`<div class="cols"><section><h2>${X.prog}</h2>${mk.map(m=>`<p class="daymark ${m.k}"><b>${MK[m.k]}:</b> ${esc(m.t)}. <a href="${esc(m.u)}" target="_blank" rel="noopener">${X.src}</a></p>`).join("")}${nt?`<p class="notice">${esc(nt)}</p>`:""}<div class="list">${t.map(e=>card(e,k)).join("")||(nt&&!filtered()?"":empty)}</div></section>
  <aside class="side">${o.length?`<section><h2>${X.allDay}</h2>${o.map(e=>openRow(e,k)).join("")}</section>`:""}${pw.length?`<section><h2>${X.soon}</h2>${pw.map(planRow).join("")}</section>`:""}
  <section class="digest"><h2>${X.rev}</h2><p>${X.revT(fmt(k))}</p><button class="btn" data-digest="${k}">${X.revB}</button></section></aside></div>`;
}
function viewWeek(){
  const m=monday(S.day); let h=""; CNT=0;
  for(let i=0;i<7;i++){ const k=add(m,i); if(k<MIN||k>MAX) continue; const t=main_(k), nt=D.notices[k], mk=marks(k); CNT+=t.length;
    h+=`<section class="dayblock${k===today()?" now":""}"><h2 class="dh"><button class="dhead" data-day="${k}"><b>${fmt(k)}</b><span>${DOW[wd(k)]}${k===today()?X.now:""}</span></button></h2><div>${mk.map(m=>`<p class="daymark ${m.k}"><b>${MK[m.k]}:</b> ${esc(m.t)}</p>`).join("")}${nt?`<p class="notice">${esc(nt)}</p>`:""}${t.map(e=>row(e,k)).join("")||(nt?"":`<p class="more">${X.noneW}</p>`)}</div></section>`; }
  const pw=D.plans.filter(e=>e.w&&e.w[0]<=add(m,6)&&m<=e.w[1]&&pass(e));
  main.innerHTML=h+(pw.length?`<section class="dayblock"><h2 class="dh"><span class="dhead"><b>${X.soon}</b></span></h2><div class="plist">${pw.map(planRow).join("")}</div></section>`:"");
}
function viewMonth(){
  const [y,mo]=S.month.split("-").map(Number), first=`${S.month}-01`, dim=new Date(Date.UTC(y,mo,0)).getUTCDate(), pad=(wd(first)+6)%7;
  let cnt=0, h=[...DS.slice(1),DS[0]].map(x=>`<div class="dow">${x}</div>`).join("");
  for(let i=0;i<Math.ceil((pad+dim)/7)*7;i++){ const n=i-pad+1; if(n<1||n>dim){ h+='<div class="cell out"></div>'; continue; }
    const k=`${S.month}-${String(n).padStart(2,"0")}`; if(k<MIN||k>MAX){ h+=`<div class="cell out"><span class="d">${n}</span></div>`; continue; }
    const t=timed(k).filter(e=>!e.key), rs=[...multi(k),...timed(k).filter(e=>e.key)], mk=marks(k), hol=mk.some(m=>m.k==="h"), cs=["culture","sport","youth"].map(c=>[c,t.filter(e=>e.c===c).length]).filter(x=>x[1]);
    cnt+=t.length+rs.length; const bc=[...cs]; for(const e of rs){ const f=bc.find(x=>x[0]===e.c); f?f[1]=f[1]+1:bc.push([e.c,1]); }
    h+=`<button class="cell${k===today()?" now":""}${hol||[0,6].includes(wd(k))?" we":""}${mk.length?" mk":""}" data-day="${k}"${k===today()?' aria-current="date"':""}><span class="d">${n}</span><span class="vh"> ${MON[mo-1]}, </span><span class="wdn">${DOW[wd(k)]}</span><span class="vh">${k===today()?", "+X.today:""}: ${X.n(t.length+rs.length)}.</span>${rs.map(e=>`<span class="bar ${e.c}${!e.r||e.r[0]===k?" a":""}${!e.r||e.r[1]===k?" z":""}${!e.r||e.r[0]===k||wd(k)===1||n===1?"":" cont"}">${T(e.sh)}</span>`).join("")}${cs.map(([c,x])=>`<span class="c ${c}"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#apple"/></svg>${x}<span> ${CAT[c].toLowerCase()}</span></span>`).join("")}${mk.length?`<span class="mk mk-${mk[0].k}">${esc(mk[0].t)}${mk.length>1?` <i aria-hidden="true">+${mk.length-1}</i><span class="vh">. ${mk.slice(1).map(m=>esc(m.t)).join(". ")}</span>`:""}</span>`:""}</button>`; }
  CNT=cnt; const pl=D.plans.filter(e=>e.mo===S.month&&pass(e)), ml=marks(first<MIN?MIN:first,`${S.month}-${dim}`);
  const ch='<svg viewBox="0 0 24 24"><path d="';
  main.innerHTML=`<div class="mhead"><h2>${X.NOM[mo-1]} ${y}</h2><button class="wk" data-month="-1" aria-label="${X.prevM}" ${S.month<=MIN.slice(0,7)?"disabled":""}>${ch}m15 5-7 7 7 7"/></svg></button><button class="wk" data-month="1" aria-label="${X.nextM}" ${S.month>=MAX.slice(0,7)?"disabled":""}>${ch}m9 5 7 7-7 7"/></svg></button></div><div class="cal">${h}</div>${pl.length||ml.length?`<div class="under">${pl.length?`<section><h2>${X.soon}</h2>${pl.map(planRow).join("")}</section>`:""}${ml.length?`<section><h2>${X.days}</h2>${markList(ml)}</section>`:""}</div>`:""}`;
}
function viewYear(){
  const dated=ym=>D.events.filter(e=>!e.key&&e.s&&pass(e)&&Object.keys(e.s).some(k=>k.startsWith(ym))).length;
  CNT=0; main.innerHTML=X.NOM.map((mn,i)=>{ const ym=`${YEAR}-${String(i+1).padStart(2,"0")}`, a=program(ym), _c=(CNT+=a.length), x=dated(ym), ml=filtered()?[]:marks(ym+"-01",ym+"-31");
    return `<section class="dayblock yb"><h2 class="dh"><button class="dhead" data-ym="${ym}"><b>${mn}</b><span>${X.openM}</span></button></h2><div>${a.map(({e,k,lab})=>`<button class="row yr ${e.c}${e.st?" soft":""}" data-open="${e.id}" data-k="${k}"><span class="t">${esc(lab)}</span>${apple(e)}<span class="n"><b>${T(e.t)}</b><span>${ct(e)}${esc(D.venues[e.v].n)}</span></span><span class="p">${e.st?WAIT[e.st].split(",")[0]:""}</span></button>`).join("")||(x?"":`<p class="more">${X.noM}</p>`)}
    ${x?`<button class="btn alt more-m" data-ym="${ym}">${X.more(x)}</button>`:""}${ml.length?markList(ml):""}</div></section>`; }).join("");
}
function viewSources(){
  CNT=-1;
  main.innerHTML=`<div class="srcs">${Object.keys(KIND).map(g=>`<section><h2>${KIND[g]}</h2><table>${D.sources.filter(s=>s.k===g).map(s=>`<tr><td><a href="${s.u}" target="_blank" rel="noopener">${esc(s.n)}</a></td><td>${esc(s.w)}</td></tr>`).join("")}</table></section>`).join("")}
  <section><h2>${X.rulesT}</h2><ul>${X.rules.map(x=>`<li>${x}</li>`).join("")}</ul></section></div>`;
}
const flat=()=>document.documentElement.hasAttribute("data-a11y")||document.documentElement.classList.contains("fc");
function render(){
  document.querySelectorAll(".tabs button").forEach(b=>b.dataset.view===S.view&&(S.view!=="day"||S.day===today())?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  document.querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===S.cat));
  document.querySelectorAll("[data-flag]").forEach(b=>b.setAttribute("aria-pressed",S[b.dataset.flag]));
  $("#district").value=S.d;
  const rv=["day","week","year"].includes(S.view); $("#ridge").hidden=!rv; $("#ridge").style.display=rv?"":"none"; $("#filters").style.display=S.view==="sources"?"none":"";
  $(".hero-in").style.paddingBottom=rv?"":"30px";
  const m=monday(S.day);
  if(S.view==="day"){ $("#h1").innerHTML=`${fmt(S.day)} <span>${yr(S.day)?yr(S.day)+` ${X.y}, `:""}${DOW[wd(S.day)]}</span>`; $("#lead").textContent=all(S.day,summary); viewDay(); }
  if(S.view==="week"){ { const a=clamp(m), z=clamp(add(m,6)); $("#h1").innerHTML=a.slice(0,7)===z.slice(0,7)?`${+a.slice(8)}-${fmt(z)}${yr(z)?` <span>${yr(z)} ${X.y}</span>`:""}`:`${fmt(a)} <span>– ${fmt(z)}${yr(z)?` ${yr(z)} ${X.y}`:""}</span>`; }; $("#lead").textContent=flat()?X.leadW2:X.leadW; viewWeek(); }
  if(S.view==="month"){ $("#h1").innerHTML=X.h1M; $("#lead").textContent=X.leadM; viewMonth(); }
  if(S.view==="year"){ $("#h1").innerHTML=`${YEAR} <span>${X.yw}</span>`; $("#lead").textContent=flat()?X.leadY2:X.leadY; viewYear(); }
  if(S.view==="sources"){ $("#h1").innerHTML=X.tabs.sources; $("#lead").textContent=X.leadS; viewSources(); }
  if(rv) ridge();
}
function go(view,o={}){ Object.assign(S,{view},o); const h=view==="day"?(S.day===today()?"":"kun/"+S.day):view==="week"?"apta/"+monday(S.day):view==="month"?"ai/"+S.month:view==="year"?"jyl":"derek"; history.pushState(null,"",h?"#"+h:location.pathname+location.search); render(); }
function route(){ const [a,b]=location.hash.slice(1).split("/"), ok=/^\d{4}-\d\d-\d\d$/.test(b||"");
  if(a==="kun"&&ok) Object.assign(S,{view:"day",day:clamp(b)}); else if(a==="apta") Object.assign(S,{view:"week",day:clamp(ok?b:today())}); else if(a==="ai") Object.assign(S,{view:"month",month:/^\d{4}-\d\d$/.test(b||"")&&b>=MIN.slice(0,7)&&b<=MAX.slice(0,7)?b:clamp(today()).slice(0,7)}); else if(a==="jyl") S.view="year"; else if(a==="derek") S.view="sources"; else Object.assign(S,{view:"day",day:clamp(today())});
  render(); }

/* ---------- әрекеттер ---------- */
const say=t=>{ const s=$("#sr"); s.textContent=""; clearTimeout(say.t); say.t=setTimeout(()=>{ s.textContent=t; },120); };
const announce=()=>say(`${$("#h1").textContent}.${CNT>=0?" "+X.found(CNT)+".":""}`);
const toast=t=>{ const e=$("#toast"); e.textContent=t; e.classList.add("on"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("on"),2600); };
async function copy(t,ok){ try{ await navigator.clipboard.writeText(t); }catch{ const a=document.createElement("textarea"); a.value=t; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); } toast(ok); }
function ics(e,k){
  const z=(k,t,h)=>{ const d=new Date(`${k}T${t}:00Z`); d.setUTCHours(d.getUTCHours()-5+h); return d.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z"; }, x=s=>s.replace(/[\\;,]/g,"\\$&"), v=D.venues[e.v];
  const fold=l=>{ const o=[]; let c="",n=0; for(const ch of l){ const b=new TextEncoder().encode(ch).length; if(n+b>73){ o.push(c); c=" "; n=1; } c+=ch; n+=b; } o.push(c); return o.join("\r\n"); };
  const dt=k=>k.replace(/-/g,"");
  const ev=e.r?[["BEGIN:VEVENT",`UID:${e.id}@almaty-kuntizbesi`,`DTSTAMP:${D.updated.replace(/[-:]/g,"")}00Z`,`DTSTART;VALUE=DATE:${dt(e.r[0])}`,`DTEND;VALUE=DATE:${dt(add(e.r[1],1))}`,`SUMMARY:${x(e.t)}`,`LOCATION:${x(v.n+(v.a?", "+v.a:""))}`,`DESCRIPTION:${x(e.desc+` ${X.wTime}. ${X.src}: `+e.src[0][1])}`,`URL:${e.src[0][1]}`,"END:VEVENT"].map(fold).join("\r\n")]:e.s[k].map((t,i)=>["BEGIN:VEVENT",`UID:${e.id}-${k}-${i}@almaty-kuntizbesi`,`DTSTAMP:${D.updated.replace(/[-:]/g,"")}00Z`,`DTSTART:${z(k,t,0)}`,`DTEND:${z(k,t,2)}`,`SUMMARY:${x(e.t)}`,`LOCATION:${x(v.n+(v.a?", "+v.a:""))}`,`DESCRIPTION:${x(e.desc+` ${X.src}: `+e.src[0][1])}`,`URL:${e.src[0][1]}`,"END:VEVENT"].map(fold).join("\r\n"));
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Almaty kuntizbesi//KK","CALSCALE:GREGORIAN",...ev,"END:VCALENDAR"].join("\r\n")],{type:"text/calendar"})); a.download=`${e.id}_${k}.ics`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); toast(X.icsOk);
}
function share(e,k){ const t=`${e.t}\n${e.st?e.lab+` (${X.soon.toLowerCase()})`:e.r?span(e.r):fmt(k)}${e.s?", "+e.s[k].join(", "):""}\n${D.venues[e.v].n}${D.venues[e.v].a?", "+D.venues[e.v].a:""}\n${e.src[0][1]}`; if(navigator.share&&matchMedia("(pointer:coarse)").matches) navigator.share({text:t}).catch(()=>{}); else copy(t,X.shareOk); }
const byId=id=>D.events.find(e=>e.id===id)||D.plans.find(e=>e.id===id), dlg=$("#dlg"); let opener=null;
dlg.addEventListener("close",()=>{ if(opener&&opener.isConnected) opener.focus(); opener=null; });
document.addEventListener("click",ev=>{
  const b=ev.target.closest("button,a"); if(!b){ if(ev.target===dlg) dlg.close(); return; }
  const d=b.dataset;
  if("kz" in d){ const p=$("#kz"), o=p.hidden; p.hidden=!o; document.querySelectorAll("[data-kz]").forEach(x=>x.hasAttribute("aria-expanded")&&x.setAttribute("aria-expanded",o)); if(o) p.querySelector("button[aria-pressed=true]").focus(); else $(".eye").focus(); return; }
  if(d.set){ if(d.set==="reset") KZ={...KZ0}; else KZ[d.set]=d.v; saveKZ(); applyKZ(); render(); say(d.set==="reset"?X.back:`${b.closest("[role=group]").querySelector("span").textContent}: ${b.textContent}`); return; }
  const was=JSON.stringify([S,LANG]);
  if(d.go){ ev.preventDefault(); go("day",{day:clamp(today())}); scrollTo(0,0); }
  else if(d.lang){ if(d.lang!==LANG){ setLang(d.lang); try{ localStorage.setItem("til",LANG); }catch{} chrome(); render(); } }
  else if(d.view){ go(d.view,d.view==="day"?{day:clamp(today())}:d.view==="month"?{month:S.day.slice(0,7)}:{}); scrollTo(0,0); }
  else if(d.day){ const c=!b.classList.contains("peak"); go("day",{day:d.day}); if(c) scrollTo(0,0); }
  else if(d.ym){ go("month",{month:d.ym}); scrollTo(0,0); }
  else if(d.week){ go(S.view,{day:clamp(add(S.day,+d.week))}); }
  else if(d.month){ const [y,m]=S.month.split("-").map(Number); go("month",{month:key(new Date(Date.UTC(y,m-1+ +d.month,1))).slice(0,7)}); }
  else if("cat" in d){ S.cat=d.cat; render(); }
  else if(d.flag){ S[d.flag]=!S[d.flag]; render(); }
  else if("reset" in d){ Object.assign(S,{cat:"",free:false,kids:false,d:""}); render(); }
  else if(d.open){ opener=b; dlg.innerHTML=`<button class="close" aria-label="${X.close}" data-close><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button>${card(byId(d.open),d.k)}`; dlg.querySelector("h3").id="dlg-t"; dlg.showModal(); }
  else if("close" in d) dlg.close();
  else if(d.ics) ics(byId(d.ics),d.k);
  else if(d.share) share(byId(d.share),d.k);
  else if(d.digest) copy(digest(d.digest),X.revOk);
  if(JSON.stringify([S,LANG])!==was) announce();
});
addEventListener("keydown",e=>{ if(e.key==="Escape"&&!$("#kz").hidden&&!dlg.open){ $(".eye").click(); } });
$("#district").addEventListener("change",e=>{ S.d=e.target.value; render(); announce(); });
/* нашар көретіндерге арналған баптаулар: қаріп өлшемі, түс схемасы, суреттер, әріп аралығы */
const KZ0={fs:"1",theme:"",img:"",sp:""};
let KZ=(()=>{ try{ return {...KZ0,...JSON.parse(localStorage.getItem("koz")||"{}")}; }catch{ return {...KZ0}; } })();
const saveKZ=()=>{ try{ localStorage.setItem("koz",JSON.stringify(KZ)); }catch{} };
function applyKZ(){
  const h=document.documentElement, on=Object.keys(KZ0).some(k=>KZ[k]!==KZ0[k]);
  for(const k in KZ0) KZ[k]===KZ0[k]?h.removeAttribute("data-"+k):h.setAttribute("data-"+k,KZ[k]);
  on?h.setAttribute("data-a11y",""):h.removeAttribute("data-a11y");
  h.classList.toggle("fc",matchMedia("(forced-colors: active)").matches);
  document.querySelectorAll("[data-set]").forEach(b=>b.dataset.set!=="reset"&&b.setAttribute("aria-pressed",KZ[b.dataset.set]===b.dataset.v));
  $(".eye").classList.toggle("on",on);
}
applyKZ();
/* беттің тұрақты мәтіндері және тіл ауыстырғыш */
function chrome(){
  const full=k=>`${fmt(k)} ${k.slice(0,4)} ${X.y}`, u=new URL(location.href);
  document.documentElement.lang=LANG; document.title=X.title; $('meta[name="description"]').content=X.about;
  document.querySelectorAll("[data-t]").forEach(e=>{ e.innerHTML=e.dataset.t.split(".").reduce((o,k)=>o[k],X); });
  document.querySelectorAll("[data-a]").forEach(e=>e.setAttribute("aria-label",X[e.dataset.a]));
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  $("#district").innerHTML=`<option value="">${X.areas}</option>`+Object.keys(DR).map(d=>`<option value="${d}">${X.opt(d)}</option>`).join("");
  $("#updated").textContent=X.upd(full(D.updated.slice(0,10)),D.updated.slice(11,16),full(MIN),full(MAX));
  LANG==="ru"?u.searchParams.set("lang","ru"):u.searchParams.delete("lang"); if(u.href!==location.href) history.replaceState(null,"",u);
}
chrome();
addEventListener("popstate",route); addEventListener("hashchange",route);
let w=innerWidth; addEventListener("resize",()=>{ if(innerWidth!==w){ w=innerWidth; if(["day","week","year"].includes(S.view)) ridge(); } });
route();
window.__digest=digest;
if("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("sw.js");
})();
