/* RiddleTalk, snapshots of 24 Oct. Date format YYMMDD.HHMM.
Posts: author, time, optional quote (>), attachment (@), linked topic (~), edit count (e).
Text columns are Russian and English. The original threads live in content.js and december.js. */
(()=>{
'use strict';
const roster = String.raw`G mrs_garrison 060622 8|Пенсионерка. В личку не пишите, я её не вижу.|Retired. Don't PM me, I can't see it.
R RonTheRealist 070112 5|Нет.|No.
T DodgeDaddy666 100710 12
J Judy_Sparkle 090318 ✨
S Шериф_Маршалл/Sheriff_Marshall 120919 ★
i insomnia_kid 230314 ☾
C ryzhaya_salfetka/ginger_napkin 110129 1
fd forest_dad 060501 15|Плохой день на рыбалке лучше хорошего на работе.|A bad day fishing beats a good day at work.
E big_E_motors 110203 ⚙
B Модератор_Билл/Mod_Bill 060425 ◆|Сначала поиск, потом новая тема.|Search first, post second.
F foodie_frank 170523 7|Мой блог о еде • последняя запись 12.02.2018|My food blog • last entry Feb 12, 2018
P PamPam_♥ 260722 🌷
ch CherylBlossom 210310 ♡
H ham_radio_hank 061120 📻
O old_mcgee 060502 5
ca candy_kiss 240907 4
N new_in_town 260915 N
rl night_owl_RL 100224 ☽
A Admin 060422 A|Вопросы по форуму к Биллу.|Board issues → Bill.
L Linda_1974 180415 L|Бронь до вечера, потом следующий.|Will hold till tonight. Then next in line.
M Mike_1972 130206 M
su susan_w 101130 S|Родительский комитет • секретарь|PTA • secretary
ke KelseyB 230918 ✿|заберите меня отсюдаааааааааа|get me outta heeeeeere
da DarlaD 160309 7
road ROADKILL 140101 🚚|Эвакуатор 24/7. После 22 двойной тариф|Towing 24/7. Double after 10 PM
dr snare_88 110506 6|раз два три ЧЕТЫРЕ|one two three FOUR
ju Jules.jpg 130503 📷|Photography is my life ©|Photography is my life ©
sa Sarah_L 081118 16
fake DefinitelyNotTyler 261023 D
co JuneCoffee 260907 ☕
he Helen_M 221006 13
jack timber_jack88 130927 15
dal m_dalton 130220 M
v xX_Void_Xx 201001 ☠|† offline is a beautiful place †|† offline is a beautiful place †
an subs_only 180814 あ|myanimelist.net/profile/DanWA • 324 завершено|myanimelist.net/profile/DanWA • 324 completed
flo waterlily 210605 🐟
u user_48291 260913 5
N2 northroom 220422 N
bob taxidermy_bob 101211 🦌|Любимцы навсегда. Прайс по запросу.|Pets forever. Rates on request.
new Chris88 261024 C
wifi Tom_6B 240718 T
cop Not_A_Cop 261015 ?
jim PastorJim 100511 ✝
post attic33 250810 A
mint mint_condition 220129 16
kid Leo_R 220829 10
ed EdWalsh 140712 5|С 1992 г. на воде.|On the water since 1992.`;
const log = String.raw`#rules admin 060422 2110 lock pin|Новеньким сюда. Правила, контакты, жалобы|New here? Rules, contacts, complaints
A 1030|Настоящие адреса, номера машин и телефоны соседей в открытом доступе не оставляем. Для этого есть личка. Жалобы на модератора отправляйте мне.|No posting other people's addresses, plates or phone numbers. Use PMs. Send moderator complaints to me.
B 180912.2031|С сегодняшнего дня жалобы на модератора отправляйте модератору.|As of today please send moderator complaints to the moderator.
B 220111.0805 e|Архив до 2016 года перенесён частично. Фото с ImageBucket больше не откроются. За восстановлением паролей пишите с почты регистрации.|Pre-2016 archive partially restored. ImageBucket photos are gone. For password resets email me from the address you registered with.
B 261002.1019|Объявления о продаже теперь можно отдельными темами. Грибы по-прежнему нельзя.|You can now list items in separate threads. Still no mushrooms.

#tools market 261022 835|Продам набор инструментов. Срочно|Tool set for sale. Need gone
L 1621 @3|Большой красный ящик, внутри всякие головки, отвёртки и прочее. Не разбираюсь. $40 за всё. Самовывоз.|Big red box, sockets screwdrivers that sort of thing. No idea what they do. $40 the lot. Pickup only.
E 1622|заберу|i'll take it
M 1625|Линда.|Linda.
L 1631|Что?|What?
M 1632|Это набор за 680 долларов.|That set cost 680 dollars.
L 1640 e|Спасибо за уточнение, Майкл.\nЦена $60.|Thank you for clarifying, Michael.\nPrice is now $60.
E 1640 >6|заберу за 60|i'll take it for 60
M 1642|ИТАН МЫ С ТОБОЙ В ОДНУ ШКОЛУ ХОДИЛИ|ETHAN WE WENT TO SCHOOL TOGETHER
E 1646 >8|за 70?|70?
L 1718|Забрали. Итан, у тебя на крыльце выпало что-то круглое. Положила в горшок с геранью.|Sold. Ethan, you dropped a round thing on the porch. It's in the geranium pot.

#plugs work 261024 87|Помогите поменять свечи. Своих инструментов временно нет|Need help changing spark plugs. Temporarily without tools
M 1953|Форд 2006. Подъеду куда скажете. Только сегодня, мне завтра в пять утра на работу.|06 Ford. Can come to you. Has to be tonight, I'm on at five tomorrow.
road 2008|а что с итаном?|what about ethan?
M 2016 >2|Любые другие варианты.|Open to literally any other suggestions.
E 2119 ~tools|майк я на работе до десяти. заезжай. денег не возьму|mike i'm here till ten. bring it in. no charge
M 2247|Спасибо Итану Сандерсу за помощь. Тему можно закрыть.|Thank you Ethan Sanders for your help. Please close.

#garage music 261019 1859|Кто репетирует в гараже на Хилл-стрит?|Who's practicing in a garage on Hill St?
su 2323|Уважаемые соседи, у меня ребёнок встаёт в школу в 6:30. Я понимаю, что у всех есть увлечения, но нельзя ли заниматься ими до десяти вечера?|Dear neighbors, my kid gets up for school at 6:30. I'm all for hobbies but could we wrap things up by ten?
T 2325|а что за музыка?|what kinda music?
su 2326|Господи. Вы прекрасно знаете.|Oh for heaven's sake. You know perfectly well.
T 2326|нет ну мне интересно как со стороны звучит|no i'm curious how it sounds from out there
su 2329|Как будто у кого-то очень тяжёлый развод.|Like somebody's going through a very messy divorce.
T 2330 >5|спасибо|thanks
C 2334|ТАЙЛЕР ОНА ЖАЛУЕТСЯ|TYLER IT'S A COMPLAINT
T 2335|я понял кэрри|i got that carrie
ke 2341|а можно ту которая вчера была в районе 23:40 куда нибудь выложить пжпжпж|can u upload the one from like 11:40 last night plsplspls
su 2342|КЕЛСИ ИДИ СПАТЬ|KELSEY GO TO BED
ke 2342|господи мам|oh my god mom
L 261020.0811 >5|Сьюзан, не всё в этом городе имеет отношение ко мне.|Susan, not everything in this town is about me.

#single dating 261013 3725 lock|МЧ 30 лет. Свой бизнес. Жильё. Автомобиль.|M / 30. Own business. Own place. Car.
T 0138|симпатичный, финансово независимый, без детей, люблю музыку, путешествия и хороший кофе. рассматриваю серьёзные отношения.\nфото в профиле|good looking, financially independent, no kids, into music travel & good coffee. open to a serious relationship.\npic in profile
ch 0139|ОГО|OH HELLO
C 0142|Тайлер, ты проиграл спор?|Tyler did you lose a bet?
T 0143|нет|no
E 0143|да|yes
ch 0144|У тебя на аве машина 😭😭😭|your pic is a truck 😭😭😭
T 0146|вот ты бы посмотрела на такого мужика и поверила что он одинок?|you'd look at a guy that handsome and believe he's single?
ch 0147 >7|я про машину или ты про машину|are we both talking about the truck
P 0730|ТАЙЛЕР МИЛЫЙ А КАК ЖЕ ТА ДЕВОЧКА КОТОРАЯ БЫЛА У ТЕБЯ В ВОСКРЕСЕНЬЕ???|TYLER HONEY WHAT ABOUT THAT GIRL YOU HAD OVER SUNDAY???
T 0732|памела пожалуйста|pamela please
P 0735 e4|ОЙ ЭТО ВСЕ ВИДЯТ?|OH CAN EVERYBODY SEE THIS?
B 0810|Закрыто по просьбе автора. Памела, ваши сообщения видны только вам, если сверху написано «Предпросмотр».|Closed at author's request. Pamela, you're the only one who can see your messages IF it says “Preview” at the top.

#job work 261021 736|Требуется официантка в Pierce’s Diner|Waitstaff wanted at Pierce’s Diner
T 1024|гибкий график, дружный коллектив, бесплатное питание, чаевые ваши. опыт необязателен. всему научим. пишите в лс|flexible hours, friendly staff, free meals, keep your tips. no experience necessary. will train. dm me
N 1108|А какая зарплата?|How much does it pay?
T 1112|ответил в лс|sent a dm
ke 1217|а с 17 берете??|do u hire at 17??
T 1256|ответил в лс|sent a dm
C 1620|А мне можно гибкий график?|Can I have flexible hours?
T 1624|нет|no
C 1626|Ответь в лс.|Check your dms.
T 1635 e|график согласовывается с кэрри|talk to carrie about hours
da 261022.1031|Кэр, дочка моей сменщицы тебе звонила вчера, рыженькая, возьми попробуй. она все лето в Порт-Анджелесе на раздаче отработала|Carrie the redhead who called yesterday is my coworker's kid, give her a shot. she worked a counter in Port Angeles all summer

#thanks city 261018 534|Благодарность сотруднику полиции|Thank you to a deputy
O 0931|Хочу поблагодарить молодую женщину, которая вчера помогла мне поменять колесо на Северной дороге. Фамилию не запомнил. Тёмные волосы, курит, очень скверно ругается. Хорошая девочка.|I'd like to thank the young lady who helped me change a tire on North Road yesterday. Didn't catch her name. Dark hair, smokes, curses something awful. Good kid.
S 0938|БЛАГОДАРНОСТЬ ПЕРЕДАМ.|I WILL PASS THAT ALONG.
P 1017|ЭТО МОЯ ДОЧЕНЬКА ❤️❤️❤️|THAT'S MY BABY ❤️❤️❤️
T 1023|памела а по каким приметам вы поняли|pamela what gave it away
P 1028 >4|ПО ТЁМНЫМ ВОЛОСАМ КОНЕЧНО|THE DARK HAIR OF COURSE
O 1306|Уважаемая Памела, у меня в багажнике остался её фонарик. Если зайду в клинику, можно у Вас оставить?|Dear Pamela, I found her flashlight in my trunk. Could I drop it off with you at the clinic?
P 1415|КОНЕЧНО!! только после трех, я на обеде!!|OF COURSE!! after three please, i'm at lunch!!

#tooth health 260923 471|Кто хороший стоматолог в Порт-Анджелесе?|Any good dentists in Port Angeles?
T 1810|посоветуйте кого нибудь. только не блэквуда на восьмой|any recommendations. anybody but blackwood on 8th
R 1824|А что с Блэквудом?|What's wrong with Blackwood?
T 1826|у меня к нему ряд вопросов|i have a few questions for him
F 1911|Я у него лечусь лет десять. Отличный специалист. У него ещё в кабинете фотография яхты, да?|Going on ten years with him. Great guy. Still got that picture of a yacht in his office?
T 1915|да|yeah
F 1958|Красивенькая.|Nice boat.
T 2202 >6|я думаю что частично оплатил её покупку|pretty sure i paid for part of it
P 260924.0803|ТАЙЛЕР у меня твоя страховка в ксероксе|TYLER your insurance card's in my copier

#band music 110507 4257 old|ИЩЕМ БАРАБАНЩИКА!!! РИДДЛСАЙД!!!|DRUMMER WANTED!!! RIDDLESIDE!!!
T 1606|короче собираем группу. нужен ударник со своей установкой. играем рок гранж альтернативу. репы у меня в гараже.\nжелательно чтоб родители разрешали до 11\nВАЖНО!!! умение играть обязательно!!!|ok so we're starting a band. need a drummer with a kit. rock grunge alternative. practice in my garage.\npreferably allowed out till 11\nIMPORTANT!!! must be able to play!!!
E 1613|ты сам научись сначала|learn to play first
T 1615|пошел нахуй итан|fuck off ethan
E 1620|я завтра во сколько прихожу|what time am i coming over tomorrow
T 1622|к 6|6
E 1626|ок|k
dr 1853|есть установка, а можно у вас ее оставить? дома нельзя|i have a kit can i leave it there? can't keep it at home
T 1902 @6|да. вон туда к стенке вместо велика влезет. можешь в вс прийти??|yea it'll fit against that wall instead of the bike. u free sun??
dr 1909|мама спрашивает там взрослые будут?|my mom wants to know if there'll be adults
T 1914|сколько ей надо|how many does she need
dr 110508.1204|она приедет со мной|she's coming with me

#sd lost 130720 249 old|Карта памяти SD 2 ГБ|2 GB SD card
ju 1704|потерял возле летнего кафе карту памяти. синяя на 2 гб. если кто-нибудь нашел верните пожалуйста там фотки\nмогу заплатить 5 долларов|lost a memory card by the outdoor cafe. blue 2gb. if anyone finds it please give it back theres pictures on it\ni can pay 5 dollars
sa 1710|Джулс она в кармане твоих шорт|Jules it's in your shorts pocket
ju 1711|я смотрел там нет|i checked its not there
sa 1712|В других|Other shorts
ju 1716|нашел\nкак удалить тему|found it\nhow do i delete this
sa 1719|мне пять долларов принеси|bring me my five bucks

#photo flood 130721 552 old|зацените фотки)) только честно|rate my pics :)) be honest
ju 1141 @16|первый раз снимал на ручном. свет не трогал, только чутка контраст. за горизонт знаю!!!|first time on manual. didn't touch the light just contrast a little. i KNOW about the horizon!!!
H 1207|В следующий раз ляг на живот. Будет на уровне глаз.|Lie down on your stomach next time. Eye level.
ju 1212|я и так лежал|i was already lying down
sa 1216|В моей белой толстовке кстати|In my white hoodie btw
ju 1220 @0|вот еще. она сказала удалить но тут же никто не увидит|one more. she told me to delete it but nobody will see it here
sa 1221|ДЖУЛИАН|JULIAN
ju 1223 e|все всё убрал|ok ok i took it down
H 1649 >1|Вернулся с работы, открыл на большом экране. Не обрезай справа. Пусть будет видно, куда она плывёт.|Back from work, opened it on the big screen. Don't crop the right side. Leave her room to swim.
ju 1722|спасибо! а у вас еще та книжка про пленку есть?|thank you! do you still have that book on film?

#reunion music 260929 1121|У кого остались старые записи Draft04?|Anyone got the old Draft04 recordings?
dr 2157 ~band|кто тогда на школьной ярмарке снимал? на диске только первые секунд 20 потом папа прямо в объектив ест кукурузу|who filmed the school fair that year? my dvd has like 20 seconds then my dad eating corn right into the lens
C 2206|У меня есть, но там я пою. Очень близко к микрофону.|I've got one but I'm singing. Very close to the mic.
T 2211|там все поют кэрри мы поэтому и разошлись|everyone sings carrie thats why we split up
dr 2219|нашел обложку в старой почте. это точно финальная версия???|found the cover in my email. is this seriously the final version???
T 2220 @17|да. не устраивает кот собирай свою группу|yeah. don't like the cat start your own band
ke 260930.0932|а где можно послушать??|where can i hear it??
T 1004 +|держи. на третьей у меня усилок сдох посередине но я вроде склеил|here. amp died halfway thru track 3 but i think i fixed it
dr 1207|ну а школьная ярмарка то есть у кого?|so does anybody have the school fair footage or what

#fur food 261015 558|Рыжая шерсть в заказе навынос|Orange hair in my takeout
su 1301|Не хотелось бы раздувать, но у сына аллергия. У вас на кухне кот?|I'd hate to make a fuss but my son has allergies. Is there a cat in your kitchen?
C 1316|Сьюзан, я сама рыжая. Кот в закусочную не ходит.|Susan, I'm a redhead. The cat doesn't come in the diner.
su 1325|Там волос длиной сантиметра три.|It's about an inch long.
C 1332|У меня чёлка.|I have bangs.
R 1344|Я сидел у окна, кот сидел снаружи. Могу подтвердить.|I was by the window, cat was outside. Can confirm.
F 1549 >5|А давно ты у окна сидишь? Я тебя в июле там видел.|How long you been at that window? Saw you there in July.
R 1601|С тех пор дважды вставал.|Been up twice since.

#till work 261017 991|Кто шарит в старых кассах? ПЛАЧУ|Anyone fix old registers? CASH
T 0732 @2|заклинило ящик и пищит так что у меня уже зубы болят. батарейку вынул. всё равно пищит|drawer's stuck and it beeps so loud my teeth hurt. took the battery out. still beeping
H 0744|Фото шильдика сзади пришли.|Send a photo of the plate on the back.
C 0746|Тай. Удали фотку.|Ty. Take this down.
T 0750|так хэнк просит еще|hank wants more
C 0750 ~fur|Посмотри. На. Фотку.|Look. At. The. Picture.
su 0752|Очень интересная у вас чёлка, Кэрри.|Interesting bangs, Carrie.
T 0754|это вообще старая фотка|this is an old pic anyway
R 0800 >7|Она и в прошлом году пищала?|Was it beeping last year too?
T 0802|рон я тебе сейчас отключу вайфай|ron i'm cutting your wifi
H 1011 e|Проблема решена. Внутри была мелочь и одна из тех пластмассовых штуковин, которыми хлеб закрывают.|Fixed. Found loose change and one of those plastic tags off a bread bag in there.

#inspect food 261021 339|На сайте округа выложили результаты проверок общепита|County food inspection reports are up
F 1801|Может кому интересно. По закусочной всё чисто. За кофейню ещё нету.|In case anyone's curious. Diner's clean. Nothing on the cafe yet.
C 1803|Тайлер пожалуйста удали уже фотографию кассы я тебя очень прошу|Tyler please i am begging you delete the cash register pic
ke 1804 ~till|ахаххахахах я только поняла ЧЕГО ОН ТАК СМОТРИТ|lmaooooo i just realized WHY HE'S MAKING THAT FACE
T 1829|кэр я пароль не помню с компа. а с телефона там чето едет|car i don't remember my login on desktop. phone layout's all wonky
C 1831|Ты сейчас откуда пишешь?|What are you posting from right now?

#toll roads 261018 1331|С каких пор мост через Тихую платный??|Since when is there a toll on the Quiet River bridge??
N 0748 @9|Заплатил два доллара. А обратно опять платить надо? Там никого нет, просто банка.|Paid two bucks. Do I have to pay on the way back? There's nobody there, just a jar.
road 0751|утром сидели двое в жилетах. один в тапках|two guys in vests there earlier. one wearing slippers
da 0756|Доусоны у меня с утра всю мелочь выгребли. Хотели пятерками, потом передумали.|Dawsons took all my change first thing. Wanted fives then changed their minds.
G 0801|А по какому праву, хотелось бы узнать???|By whose authority may I ask???
R 0806|В банку у дороги он положил два доллара. Сам.|He put two dollars in a jar on the side of the road. Voluntarily.
N 0814 >5|Там на бумажке было написано «ведётся видеонаблюдение».|Said “video surveillance” on a piece of paper.
road 0819 >6|ну младший иногда снимает на телефон|well the younger one films stuff on his phone sometimes
S 0915|КТО УЖЕ ОТДАЛ ДЕНЬГИ, ПОЗВОНИТЕ В УПРАВЛЕНИЕ.|IF YOU ALREADY PAID CALL THE OFFICE.
S 0941|ПО ОДНОМУ РАЗУ.|ONCE.

#hole roads 260224 3380|Кто-нибудь собирается заделывать эту чёртову яму?|Anyone gonna fill that damn pothole?
road 1218|до весны дожить просили. это которую весну вы имели в виду?|they said hang on till spring. which spring was that
O 1409|Я щебёнки туда сыпал. Дождём вымыло.|I put gravel in there. Rain washed it out.
E 1426|мне за эту яму надо городу процент отчислять|i should pay the town commission on that pothole
G 260225.0912|Я налоги плачу, между прочим.|I pay taxes you know.
road 260503.1441|ап|bump
road 260816.1721|ап|bump
road 261019.1407 @11|забираю слова обратно. мужики, спасибо|i take it back. thanks guys
R 1542 ~toll|Поблагодари тех, кто скинулся.|Thank the people who chipped in.

#truck roads 261021 1718|ЧЕЙ ЛЕСОВОЗ ОПЯТЬ У МЕНЯ НА ГАЗОНЕ|WHOSE LOGGING TRUCK IS ON MY LAWN AGAIN
G 0954 @10|Второй за три дня!!! Вы там все по одному навигатору ездите???|Second one in three days!!! Are you all sharing one GPS???
road 1002|миссис г я с ним созвонился. он сдавать боится у вас там провода. я подъеду|mrs g i got him on the phone. he can't back up with those wires there. on my way
G 1004|Да я с ним сама созвонилась. Он у меня в кухне сидит.|I've been in touch with him myself. He's sitting in my kitchen.
N 1010|А почему именно к вам?|Why your house in particular?
G 1014 ~hole|Потому что какой-то ОЧЕНЬ УМНЫЙ человек сказал ему «направо после ямы». Ямы теперь НЕТ.|Because some GENIUS told him “right after the pothole.” There IS NO POTHOLE.
O 1027|Не кричите. Я в феврале объяснял.|No need to shout. I gave him directions in February.
G 1145 e|Ребята, кто помогал, заберите термос. Не мой. Синий.|Boys, whoever came to help, come get your thermos. Not mine. Blue.

#vote roads 261022 875 poll|Предлагаю вернуть яму. Голосуем|Bring back the pothole. Vote
R 0800 ~truck|Желательно до понедельника. В понедельник везут доски.|Preferably before Monday. Lumber delivery Monday.
G 0802|Рон, устройся на работу.|Ron, get a job.
R 0809|Я на работе.|I'm at work.
E 0827|а второй вариант можно два раза выбрать?|can i pick the second one twice
G 0955|Мне не нужен знак «Осторожно, Гаррисон». Нужен нормальный указатель.|I don't need a “Beware of Garrison” sign. I need real directions.
B 1112|Варианты после начала голосования менять нельзя. Да, даже если вы передумали, Рон.|Options can't be changed once voting starts. Even if you changed your mind, Ron.
N 261024.1658|Я не понял. Мост теперь бесплатный?|I'm lost. Is the bridge free now?

#coffee food 261023 1488|Ну как вам новая кофейня?|So how's the new coffee shop?
ch 1141|там латте с лавандой!! и если со своей кружкой то дешевле 💜💜|they have lavender lattes!! discount if u bring ur own mug 💜💜
F 1212|Мне зашло. Взял булку с кардамоном, серединка сырая чуть-чуть, но люблю такие.|Pretty good. Had a cardamom roll, slightly doughy center but I like that.
fake 1227|как обычный житель города скажу: уступает закусочной пирса по ряду параметров|as an ordinary resident of this town i feel it falls short of pierce's diner in several respects
ch 1229|по каким????|which ones????
fake 1231|парковочных мест 6. у пирса 14. открываются в восемь. у пирса уже открыто. и с кружкой своей к нему тоже можно|6 parking spots. pierce has 14. they open at eight. pierce is already open. he lets you bring your own mug too
C 1236|Обычный житель города, у нас закончились сливки.|Ordinary resident of this town, we're out of cream.
fake 1238|сейчас привезу|be right there
fake 1240|{deleted}|{deleted}
R 1243 >7|Я это на всякий случай процитирую.|Just quoting for safekeeping.
co 261024.2102|Всем добрый вечер! Лавандовый сироп на сегодня закончился. Завтра привезут к обеду. И да, с собаками можно :)|Evening all! Out of lavender syrup for today. More by noon tomorrow. And yes, dogs welcome :)

#buddy lost 250403 6703 lock|Нашлась собака|Dog found
he 2012 @13|Всем спасибо, Бадди вернулся домой самостоятельно. Худой, грязный, но целый. Спасибо всем, кто помогал искать! Тему можно закрыть.|Thank you, Buddy made it home on his own. Thin and dirty but in one piece. Thanks to everyone who looked! Please close.
ch 2025|урааааааа 😭❤️❤️ балуй его теперь за всех нас|yaaaay 😭❤️❤️ spoil him rotten for us
he 2054 @14|Вымыла. Не хочет заходить с крыльца, боится чего-то. Посижу с ним.|Gave him a bath. Won't come in off the porch, scared of something. I'll sit with him.
B 2117|Закрыто.|Closed.
he 250407.1428|Билл, откройте пожалуйста тему обратно.|Bill, please open this up again.
B 1430|Открыл. Опять сбежал?|Done. Got out again?
he 1437|Нет.\nМуж сейчас приехал с настоящим Бадди.|No.\nMy husband just got back with the real Buddy.

#tires market 140720 291 old|Резина на зиму, комплект|Winter tires, full set
jack 1120|4 штуки одинаковых r16. на одной жгут, больше скину если сами с трейлерного заберете. мне негде их держать|4 matching r16s. one plugged. knock more off if you pick up at the park. got nowhere to keep em
O 1306|Телефон в личке.|Number in PMs.
jack 140721.1809|продал все, спасибо за кофе)|sold em all, thanks for the coffee :)

#vet health 140825 115 old|Ветеринар кто хороший?|Good vet around here?
jack 0645|трэвис котенка притащил у него глаза слиплись. кто со скольки открывается? обзвонил двоих там автоответчик|travis brought a kitten home its eyes stuck shut. what time do they open? tried two places got a machine
G 0702|На Мельничной с восьми. Переноску могу дать.|Mill St opens at eight. You can borrow my carrier.
jack 0718|спасибо мы его в коробку пока посадили|thanks got him in a box for now
jack 140902.1202 @0|показываю бандита как обещал)|here's the bandit like i promised :)

#trout flood 140909 355 old|кто куда на форель?|where's everybody catching trout?
jack 1603|с утра у моста по нулям. где сейчас берет? без машины если что|nothing at the bridge all morning. what's good rn? i'm on foot btw
fd 1744|Пешком далековато. Могу подобрать по пути, если к пяти встанешь.|Long walk. I'll pick you up if you can be up by five.
jack 1759|да я не лягу тогда вообще))|hell i'll just stay up then lol
fd 140910.0508|Пять ноль восемь.|It's five oh eight.
jack 1348 e|сорян мужики. будильник даж не слышал|sorry guys. slept right thru the alarm

#heater market 141113 158 old|Куплю обогреватель для трейлера|Need a heater for the trailer
jack 2120|не дорогой. мама на праздник приедет а у нас в носках спать приходится|something cheap. mom's coming for the holidays and we sleep in socks in here
G 141114.0720|Забери наш из сарая, он почти новый. Взамен мне бы полку повесить в кладовой.|Ours is in the shed, barely used. Could use a shelf put up in the pantry in return.
jack 0755|хорошо. дрель есть у вас? у меня своей нет|sure. you got a drill? don't have one
G 0814|Найдём.|We'll find one.

#baby market 130227 228 old|Видеоняня с картой памяти|Baby monitor with SD slot
dal 1258|подскажите кто пользовался, ищу чтоб писало на карту даже когда монитор погашен. и как там видно ночью? у нас вообще темно, плотные шторы|any experience? need it to record to a card even with the screen off. can you see at night? pitch black in there with our blackout curtains
su 1541|У нас с подсветкой. Из кроватки видно красный огонёк, дочь на него всё время смотрела вместо того чтоб спать.|Ours has night vision. You can see this red light from the crib, my kid used to stare at it instead of sleeping.
H 1638|Модель скинул в личку. Звук пишет только на родительский блок. На карту идёт одно видео.|Sent model in PM. Audio only goes to the parent unit. Video only on the card.
dal 130302.0955|взяли такую же, спасибо. жене теперь поспокойнее|got the same one thanks. wife sleeps easier now

#swing lost 180630 83 old|Синяя детская кофта у качелей|Blue kids sweatshirt by the swings
dal 1215|мы в субботу на площадке забыли, на воротнике изнутри «Ноа». если кто забрал напишите пожалуйста|left it at the playground saturday, says Noah inside the collar. please dm if you picked it up
dal 1749 e|нашлась. он надел под вторую|found it. he wore it under his other one

#anime flood 261023 3286|чел который вернул мне Евангелион без второго диска|to whoever returned my Eva box without disc 2
v 1957|у меня теперь две первых болванки. на одной написано «евангелион 1» на второй «ЕВА ОДИН» я в курсе что это одно и то же. обменяй. ты знаешь где я живу|now i have two disc ones. one says evangelion 1 the other says EVA ONE yes i'm aware that's the same thing. trade me. u know where i live
ke 2003|это бог бережет тебя от последних двух серий|god is protecting u from the last two episodes
an 2004 >2|люди которые скипают 25 и 26 а потом пишут эссе на тему «я не понял концовку» 👍|people who skip 25 and 26 then write an essay on how they didn't get the ending 👍
ke 2008 >3|я не скипала. я смотрела как они на стуле сидят 40 минут и мне не понравилось. мне можно???|i didn't skip. watched them sit on a chair for 40 minutes and didn't like it. am i allowed???
v 2010|на втором диске вообще с 7 по 12 серии|disc two is literally episodes 7 thru 12
an 2017 >4|вы зачем вообще смотрите сериал о том как люди не умеют между собой разговаривать если вам неинтересно слушать как они пытаются|why even watch a show about people who can't communicate if you don't care to hear them try
ke 2019|я его в 12 начала смотреть потому что там фиолетовый робот с ножом был на картинке дэн я не знаю блять что ты хочешь от меня|i started it at 12 cause the picture had a purple robot with a knife dan what the fuck do u want from me
dr 2024|там еще пингвин|also penguin
an 2026 >7|я не дэн|i'm not dan
ke 2027|у тебя в подписи ссылка на твой мал где ты дэн|your sig links to your mal where you're dan
an 2030|данный аккаунт ведут два человека|two people run this account
dr 2030|позови дэна|get dan
ch 2116|простите а это где девочка с голубыми волосами? мне кошку в честь неё назвали а я так и не посмотрела))|sorry is this the one with the blue haired girl? my cat's named after her & i never watched it lol
v 2119|да. и кстати у тебя в машине есть сд привод?|yeah. btw does your car have a cd player?
ch 2120|ну|yeah?
v 2122|нажми eject|press eject
ch 2126|блин|shit
v 2127|НУ|WELL
ch 2129|там караоке хитс 2004 я забыла про него совсем 💖💖💖|it's karaoke hits 2004 forgot i even had it 💖💖💖
an 261024.0116 >4|всем привет, это дэн. мне тоже не понравилось|hey guys dan here. i didn't like it either
v 1635 e ~disc|диск нашел. спасибо за нихуя|found the disc. thanks for fuck all

#disc market 261024 270|коробка двд и проводов БЕСПЛАТНО|box of dvds and cables FREE
L 1008|Одна коробка. Под дождём не оставлю, звоните в дверь. Только целиком.|One box. Not leaving it out in the rain, ring the bell. Take the whole thing.
v 1011|можно глянуть что там за диски? там один должен быть нарисован глаз черным маркером|could u check the discs? looking for one with an eye drawn in black marker
L 1028|Нашла. Забирай коробку.|Found it. Come get the box.
v 1031|мне только диск нужен|i just need that disc
L 1034|Я знаю.|I know.
v 1615|кому нужны провода|anybody need cables

#losttv flood 261020 1517|Досмотрела LOST, объясните одну вещь БЕЗ СПОЙЛЕРОВ|Finished LOST, one question NO SPOILERS
ca 0043|вот они когда в самолете обратно летят. как там с гитарой в салон пустили?? мне на прошлой неделе не разрешили маленькую сумку с туфлями взять|when they're flying back. how'd they get a guitar on the plane?? last week they wouldn't even let me bring a little bag with my heels in it
R 0050|Если досмотрела, то почему без спойлеров?|If you finished why no spoilers?
ca 0052|потому что я на третьем сезоне и тут майк написал что они все умерли и я перемотала на конец|cause i'm on season three and mike said they're all dead so i skipped to the end
M 0107|Я про другую ветку писал. Где у парня рыбки в аквариуме.|I was talking about the other thread. The guy with the fish tank.
an 0115|они не были мертвы всё время. вы чем смотрите вообще|they weren't dead the whole time. do you people even watch
ca 0116|я щас реально заблокирую всех|i'm actually blocking all of you
T 0137 >1|отдельное место покупаешь под гитару. потом весь полет слушаешь как чувак у окна пытается через нее заказать томатный сок|buy a seat for the guitar. spend the flight listening to the guy by the window try to order tomato juice over it
ca 0149|спасибо тай ❤️ вот ОДИН нормальный человек|thanks ty ❤️ ONE normal person

#fish health 261019 190|Аквариум. Без осуждения пожалуйста|Fish tank. No judgement please
flo 2043|переезжали, оставили брату ключи чтоб покормил. вернулись вода как молоко. фильтр из розетки вытащен. у кого можно взять на ночь запасной?|went away to move stuff gave my brother the keys to feed them. came home water's like milk. filter unplugged. anyone got a spare for tonight?
fd 2058|На 30 галлонов есть, могу подвезти.|Got one for a 30 gallon. Can drop it off.
flo 2100|написала вам!|messaged you!
flo 2355|ребят спасибо кто откликнулся. уже не надо|thanks everyone who reached out. too late
M 261020.0038|Лиза, а сомы? Там два сома ещё было.|Lisa what about the catfish? There were two of those too.
flo 0039|тоже|them too

#noodle flood 261024 1415|если я съем бульонный кубик и запью кипятком внутри получится суп?|if i eat a stock cube and drink boiling water does that make soup inside me
v 0147|чисто теоритически. у нас газ отключили|purely theorectical. gas got cut off
C 0148|НЕ ПЕЙ КИПЯТОК|DO NOT DRINK BOILING WATER
v 0149|кэрри я не дебил|carrie i'm not stupid
v 0150|я подожду пока остынет|i'll let it cool down
F 0154|А где граница между супом и бульоном? По-вашему, чай это суп?|Where do you draw the line between soup and broth? Is tea soup to you?
dr 0202|море это суп|the ocean is soup
H 0208 >6|Обоснуй.|Explain.
dr 0210|вода соль овощи рыба. кипит в районе вулканов|water salt veggies fish. boils near volcanoes
F 0214 >8|Водоросли. Это не овощи.|Algae. Not vegetables.
C 0216|Я тебе оставила порцию на стойке. Забери до трёх.|Left you a bowl at the counter. Pick it up before three.
v 0255|спс за суп и за то что не спросила больше ничего|ty for the soup and for not asking any more questions
C 0303|💛|💛
F 0925|Проверил. Морская капуста считается овощем. Приношу извинения.|Looked it up. Kelp counts as a vegetable. I apologize.
dr 2145|вот за это фрэнк я тебя уважаю|this is why i respect you frank

#nights flood 261024 676|кто что делает ПРЯМО СЕЙЧАС|what are you doing RIGHT NOW
ke 2019|сижу на дне рождения у тети. за полтора часа меня трижды спросили про колледж и один раз про месячные. спасите|aunt's birthday. been asked about college 3 times & my period once in 90 minutes. help
an 2022|меняю термопасту. кошке хочется участвовать|replacing thermal paste. cat wants in
ch 2024|покажи котяяя|cat taxxxxxx
O 2036|Интересно, кто-нибудь из вас ещё штопает носки? Вот я штопаю.|Wonder if any of you still darn your socks. That's what I'm doing.
G 2041|А чем штопаете, если не секрет? Всё, что у меня осталось из ниток, рвётся прямо в руках.|What thread if you don't mind? All I've got left snaps in my hands.
O 2044|Могу завтра занести. Там на упаковке по-французски, я не прочту.|Can drop some by tomorrow. Packet's in French, can't read it.
G 2055|Заходите после одиннадцати. Я блинчиков напеку.|Come by after eleven. I'll make pancakes.
ch 2057|так у нас на глазах чтото зарождается или мне пора уже спать 🥹🥹🥹|wait are we witnessing something here or do i need to go to bed 🥹🥹🥹
G 2108|Спать.|Bed.
ke 2221|апдейт теперь мы смотрим свадьбу тети на кассете. с предыдушим мужем. нынешний тоже смотрит|update we're watching auntie's wedding tape now. previuos husband. current husband's watching too
dr 2226|у кого нибудь есть способ узнать на какой громкости я сейчас пою относительно соседей|any way to tell how loud i'm singing relative to my neighbors
su 2229|Есть.|Yes.
ke 2231|мам ты же со мной. ты куда ушла|mom ur here with me. where did u go
su 2234|В машину. Пойдём домой?|Car. Wanna go home?
ke 2234|ДА|YES

#pizza flood 261011 911 poll|Какая часть пиццы принадлежит тому кто за ней сходил|How much pizza does the guy who went to get it own
dr 1931|допустим я пошел за пиццей. шел 11 минут туда и 11 обратно. дождь. считаю имею право выбрать кусок первым|say i went to get pizza. 11 minutes each way. rain. i think i get first pick
T 1934|поинтересуйтесь у автора сколько кусков он выбрал по дороге|ask op how many slices he picked on the walk back
dr 1938|давайте обсуждать принцип а не частности|we're discussing principles not specifics
E 1941|три|three
dr 1941|ДВА|TWO
E 1942|я голосовал|i was voting

#test admin 261024 49 lock|Тест|Test
u 2206|123|123
#test2 admin 261024 38 lock|тест 2|test 2
u 2209|а так|how about now
#bill admin 261024 281 lock|БИЛЛ УДАЛИ ПРЕДЫДУЩИЕ ДВЕ ТЕМЫ|BILL DELETE THE LAST TWO THREADS
u 2212|получилось. пароль вспомнил|it worked. remembered the password
B 2219|Чей?|Whose?
u 2224|свой. старый. там где я на лодке|mine. old one. the one of me on a boat
B 2229 ~pass|Эд, у тебя на всех лодка.|Ed, you're on a boat in all of them.

#pass admin 260913 504|Удалите пожалуйста мой аккаунт|Please delete my account
u 1804|и пришлите пароль от старого|and send me my old password
B 1858|Имя пользователя?|Username?
u 1902|Эдвард|Edward
B 1907|Эд, что написано над твоей картинкой?|Ed, what does it say above your picture?
u 1908|Вот именно это я у тебя и спрашиваю|That's literally what I'm asking you
B 1924|Позвони мне.|Call me.

#ava admin 261008 96|Как поменять аватарку|How to change my avatar
P 1159|И КАК СДЕЛАТЬ ЧТОБЫ КРАСИВОЕ БЛЕСТЯЩЕЕ ИМЯ КАК У ДЕВУШКИ С КОТИКОМ??|AND HOW TO MAKE MY NAME ALL PRETTY AND SPARKLY LIKE THE GIRL WITH THE CAT??
ch 1327|Памела я вам сердечко в личку скинула, скопируйте его вместе с ником и в поле имя вставьте ❤️|Pamela sent a heart to your inbox, copy it with the username and paste it in the name field ❤️
P 1458|♥|♥
P 1459|♥|♥
P 1501|♥|♥
ch 1502|почти!|almost!
P 1511|получилось!!!!! спасибочки 🌷🌷🌷|it worked!!!!! thank you 🌷🌷🌷

#chair market 220426 119|Куплю холодильник|Looking for a fridge
N2 1434|нужен маленький под стол. можно без морозилки|small one that'll fit under a desk. don't need a freezer
L 261023.1740|Актуально?|Still looking?

#stuff work 261021 17|Нужны коробки для переезда|Need moving boxes
flo 1709|штук 10. из под бананов отлично подойдут. только сухие|about 10. banana boxes would be perfect. dry only
da 1746|На разгрузку во двор подъезжай завтра к семи, отложу.|Come round to the loading dock tomorrow at seven. I'll set some aside.

#seattle roads 261023 62|Кто едет в Сиэтл в пятницу?|Anyone going to Seattle Friday?
ca 1424|девочкииии надо передать туфли сестре до хэллоуина, с меня кофе и денюжка на бенз 💋|girlieeeees need to get shoes to my sister by halloween, coffee and gas money on me 💋
sa 1515|Брат сейчас в Сиэтле, могу попросить забрать на вокзале. С автобусом отправь.|My brother's in Seattle, I can ask him to pick them up at the station. Put them on the bus.
ca 1518|сарааа спасла!!! они в коробке большой ниче??|saraaaa lifesaver!!! big box that ok??
ju 1617|Мне дали ссылку на эту тему и сказали, что я уже согласился.|Someone sent me this link and told me I'd already said yes.
ca 1621|ой))))) я могу без коробки|oops :)))) i can take em out
ju 1630|Оставь. И набей носы бумагой, пожалуйста. После той поездки твои красные лодочки до сих пор мне снятся.|Leave it. And stuff the toes with paper, please. Those red pumps from last time still haunt me.

#bird work 261014 805|Срочно нужен человек с бензопилой|Urgent. Need a guy with a chainsaw
bob 1730|Добрый вечер. Можно и женщину. Необходимо отделить голову от туловища. Инструмент верну чистым.|Good evening. A woman would be fine too. Need to separate the head from the body. Tools will be returned clean.
B 1736|Боб. Мы договаривались.|Bob. We talked about this.
bob 1740 e|У деревянного лося, извините. Заказчик не замерил дверной проём.|Wooden moose, my apologies. Client didn't measure the doorway.
fd 1744|Могу с утра. Зачем голову-то? Рога не снимаются?|Can come by in the morning. Why the head? Antlers won't come off?
bob 1753|А ведь снимаются. Спасибо Вам большое, всего доброго.|Well I'll be. They do. Thank you very much, have a good one.

#meet dating 261024 194|Ищу женщину с которой танцевал в пятницу|Looking for the woman I danced with on Friday
new 1147|в Бир Сансет. красные сапоги. вы мне оставили телефон на чеке и я его постирал. помню 2 последние цифры 19|Beer Sunset. red boots. you gave me your number on a receipt & i washed it. remember last two digits 19
ca 1207|это я))) там 91 в конце если что|that was me :))) ends in 91 btw
new 1209|Вам ещё кто-то упал на ногу потом?|Someone fell on your foot later right?
ca 1212|ааааа ну тогда не я|ahhhhh then nope
ch 1337|а че сапоги у всех одинаковые😭|why's everybody got the same boots 😭
ca 1409|а ты не помнишь как мы с тобой в августе с одной карты 8 пар заказали чтобы доставка бесплатная была?|remember us putting 8 pairs on one card in august to get free shipping?
new 2319|Девушки спасибо. Мы нашлись.|Thanks ladies. Found each other.

#net city 261024 352|У кого еще интернет на Эльм лёг|Internet down on Elm again?
wifi 1654|с 16:40 лампочка красная. у меня удаленка горит|red light since 4:40. i work from home i'm screwed
H 1659|Северная сторона работает. Дальше за поворотом кабель на земле.|North side's up. Cable's on the ground around the bend.
da 1728|у нас только наличка пока, имейте ввиду народ. банкомат у входа тоже лежит|cash only here folks just so you know. atm at the entrance down too
ca 1754|у меня работает|mine works
ca 1755|а нет я на вайфае у мужика сверху|wait no i'm on the upstairs guy's wifi
wifi 1756|ты в шестой живешь?|you in unit six?
ca 1758|нет|no
wifi 1801|щас проверим|let's find out
ca 1824|поменяй обратно пж|change it back pls

#friday city 261015 419|Где по пятницам собирается молодёжь нашего города?|Where do the young people in town hang out Fridays?
cop 1943|Всем салют, ребята! Где теперь у нас принято «тусить»? Интересуют места скопления сверстников в тёмное время суток.|Greetings, guys! Where do we “hang” these days? Interested in places where my peers congregate after dark.
ke 1944|у здания суда в 8. захвати светоотражающий жилет|courthouse at 8. bring a high vis vest
v 1951|на кружке макраме при церкви|church macrame night
jim 1957|По пятницам у нас настольный теннис. Макраме со среды перенесли на вторник.|Fridays are table tennis. Macramé moved from Wednesday to Tuesday.
cop 2003|А за мотелем больше нет?|Not behind the motel anymore?
T 2010|дик ну я тебе дал пароль от камер зачем вот это всё|dick i gave you the camera login why are we doing this
cop 2021|Я НЕ ДИК.|I AM NOT DICK.

#poem flood 261016 242|стих. первый раз тут выкладываю|poem. first time posting one
v 0045 e|куда девается свет\nкогда я закрываю глаза\nвот так бы и мне\nне оставив тёплого места в кровати\n\nхз удалю утром|where does the light go\nwhen i close my eyes\nwish i could do that\nwithout leaving a warm spot in the bed\n\nidk deleting in the morning
jim 0723|Мне очень понравилась последняя строчка.|I really liked the last line.
v 0839|про удалю утром?|the deleting in the morning part?
jim 0848|Нет, про тёплое место. Пришлёшь ещё что-нибудь?|No, the warm spot. Would you send me some more?
v 1237|у вас личка переполнена|your inbox is full
jim 1814|Теперь нет.|Not anymore.

#post city 261024 39|Почта сегодня до скольки?|When does the post office close today?
post 1313|по телефону не отвечают|nobody's picking up
da 1321|до часу по субботам|one on saturdays
post 1321|блин|damn

#bus roads 260218 34|По воскресеньям ещё ходит 6:20 до Порт-Анджелеса?|6:20 to Port Angeles still run Sundays?
post 1103|и где остановка теперь, со стороны аптеки или напротив? на сайте два расписания|and where's the stop now pharmacy side or opposite? website has two timetables

#chairs market 230709 105|Меняю 4 стула на 4 таких же но зелёных|Trade 4 chairs for 4 identical chairs in green
mint 1505 @0|цвет на втором фото. размер тот же нужен прям впритык стоят к стене|color in second pic. need exact same size they barely fit along that wall

#rain lost 261024 22|Синий термос|Blue thermos
kid 2231 ~truck|миссис гаррисон папа заедет утром. он говорит крышка подтекает не кладите набок|mrs garrison dad will be there in the morning. says lid leaks don't put it on its side
G 2242|Положила в раковину. Скажи папе, что забор починили. И спасибо ему ещё раз.|It's in the sink. Tell your dad the fence is fixed. And thanks again.

#road night 261012 1416|за мотелем кто-нибудь еще слышал?|anybody else hear that behind the motel?
i 0253|как по дереву чем то железным. три раза потом тихо потом еще три. я в номере который окнами на лес, на ресепшене никого|like metal on wood. three times then quiet then three more. in the room facing the woods nobody's at the desk
T 0301|пересажу тебя на другую сторону. на стойке звонок нажми|i'll move you across the hall. hit the bell at the desk
i 0314|спс|thx
H 0848|Вдоль забора фал висит на флагштоке. При ветре бьёт как раз так.|Loose halyard on the flagpole by the fence. Makes that noise in the wind.
i 261013.0244|я когда нажал на звонок оно перестало. щас пока не слышно|it stopped when i hit the bell. nothing so far tonight
i 0251|подождите это вы мне вчера отвечали с моего аккаунта? я же пароль менял|wait were you posting from my account yesterday? i changed my password
i 0254|бля я не писал про звонок|fuck i didn't write the thing about the bell
T 0305|слушай сходи вниз набери меня со стационарного|hey go downstairs call me on the landline

#hose work 261024 11|Нужен сантехник до утра|Need plumber before morning
mint 2331|Сорвало шланг под раковиной, воду перекрыла. Номер из справочника уже не работает. Кто на выезд сейчас?|Hose under sink came off. Water is off. Directory number out of service. Anybody doing house calls now?

#nobody admin 261024 118|Почему меня подписало на тему про Додж?|Why am I subscribed to the Dodge thread?
ed 1631|Я там не писал никогда, уведомления на почту сыпятся третий день.|Never posted in it but my inbox has been filling up for three days.
B 1742|Эд, ты нашёл старый аккаунт? Поздравляю.|Ed, you found your old account? Congrats.
ed 1758|Я его и не терял. Я Эд Уолш. Я знаю про какого ты. У него мотор на лодке с другой стороны.|Never lost it. I'm Ed Walsh. I know who you mean. His motor's on the other side of the boat.

#pie2 food 261022 412|ВИШНЁВЫЙ С ЗЕФИРОМ. ФОТО ПРИКРЕПИЛОСЬ???|CHERRY MARSHMALLOW. DID THE PICTURE GO THROUGH???
P 1312 @8 ~pie|ДЕВОЧКИ ВОТ ОБЕЩАЛА!!! покупаете готовый корж, банку вишни, остальное я сейчас с бумажки перепишу!!!|GIRLS HERE IT IS AS PROMISED!!! buy a pie crust, one can of cherries, let me copy the rest from my notes!!!
C 1340|Всё видно! Можно утащу себе фотку?|It worked! Can I save the pic?
P 1416|Конечно дорогая!! только не говори Роззи что я пеку, пусть думает что в холодильнике одна капуста тогда точно придет к ужину))|Of course honey!! don't tell Rosie i'm baking, let her think there's nothing but cabbage in the fridge then she'll come home for dinner for sure :))
F 261023.1409|Памела, напомню насчёт рецепта.|Pamela, just a reminder about the recipe.
P 1631|Фрэнк а я разве вам его не отправила вчера????|Frank didn't i send it to you yesterday????
B 1644|Мне. Я переслал.|Me. I forwarded it.

#pans city 260902 1260|Кто забрал с ярмарки стеклянное блюдо с синей крышкой???|Who took the glass dish with the blue lid from the fair???
J 1841|Девочки я вообще не в претензии!!! 🤗🤗 Просто у меня дома теперь точно такое же но с надписью «С любовью, бабушка» на донышке. А у меня обе бабушки умерли задолго до появления этой прекрасной фирмы на рынке 😅\nПосмотрите пожалуйста когда будете мыть!!! На моём уголок отбит, если провести пальцем можно порезаться!!! Только не проводите|Girls I'm not mad at all!!! 🤗🤗 I just got home with an identical dish except it says “Love, Grandma” on the bottom. Both of mine passed long before this wonderful company hit the market 😅\nPlease check when you wash up!!! Mine has a chip on one corner you can cut yourself if you run your finger over it!!! Please don't
P 1853|ДЖУДИ ТАМ ВНУТРИ ЕЩЁ САЛАТ БЫЛ???|JUDY WAS THERE STILL SALAD IN IT???
J 1854|Пэм ну точно не скажу, Ричард доедал прямо из него когда мы со стола убирали|Pam can't be sure Richard was eating out of it while we cleared the table
S 1859|Я ДЕРЖАЛ БЛЮДО.|I WAS HOLDING THE DISH.
J 1900|хорошо Ричард 😘😘😘|okay Richard 😘😘😘
flo 2017|это моё... господи. бабушка сама гравировала у неё была такая маленькая машинка. я на работе до ночи вы завтра дома будете?|that's mine... oh god. granny engraved it herself she had this little machine. i'm at work till late will you be home tomorrow?
J 2025|Ой Лизочка как же хорошо что нашлась!!!! Скажи где работаешь я тебе сейчас привезу. Заодно заберу своё если оно у тебя))|Oh Lisa so glad we found you!!!! Tell me where you work I'll bring it over right now. Pick mine up too if you have it :))
flo 2028|у меня никакого нет к сожалению(|i don't have one at all sorry :(
J 2031|ну и бог с ним))) адрес напиши в личку|oh well who cares :))) send me the address privately

#route roads 260828 821|Если вы едете за эвакуатором по Северной, прочтите|If you drive behind a tow truck on North Rd please read
road 2254|я домой в 10 попал и до сих пор руки ходуном. на серпантине где после ручья сразу два поворота там сейчас ветки пообрезали, снизу если смотреть видно кусок дороги и кажется что он пустой. а оттуда до этого куска еще метров 150 которых вы не видите. я наверх иду груженый, за мной белая хонда мигает сзади чуть ли не на платформу лезет, я думаю щас на кармане пропущу. он меня через сплошную и тут с горы фургон с хлебом.\nкороче парню на фургоне если читаешь спасибо. номер хонды писать не буду у него мать у меня во дворе живет я к ней утром сам зайду|got home at 10 and my hands are still shaking. those two bends right past the creek they cut the branches back, you look up from below and see a stretch of empty road. there's another 150 yards you CAN'T see before you get to it. i'm hauling uphill loaded, white honda flashing his lights practically climbing up my bed. i'm gonna let him past at the turnout. he crosses the double yellow to pass me and here comes the bread van downhill.\nanyway guy in the van if you're reading thanks. won't post the plate on the honda, kid's mom lives across the yard i'll see her in the morning
road 2258|и не надо мне в личку про регистратор я в курсе как он работает|and quit messaging me about the dashcam i know how it works
J 2306|Господи, ты сам как??? Позвони мне пожалуйста я тебе скинула номер. Я кажется знаю кто на хлебной сегодня был|Oh my god are you okay??? Please call me I sent my number. I think I know who had the bread run today
road 260829.0907|нормально. нашлись. джуди спасибо|all good. found him. thanks judy
da 1136|Это у тебя сзади на платформе мой минивэн был чтоли|Was that my minivan on the back of your truck
road 1146|дарл я тебе его уже привез и ты даже пока я его сгружал ни разу не вышла|darl i already brought it back you didn't even come outside while i was unloading
da 1150|Я думала ты мне газон косишь. У вас с соседом одинаковые кепки.|I thought you were cutting my grass. You and the neighbor have the same hat.

#porch lost 261024 8|Ключ на красной резинке|Key on a red elastic
co 2337|Протирала столы на веранде, нашла между досками. Забрать завтра с восьми на кассе, спросите Джун.|Found it between the boards wiping the patio tables down. Pick up at the counter tomorrow from eight, ask for June.`;
const clocks = `sap 141119 0412 lock old
dalton 191003 0647 old
donut 261007 1651 1739 1814
pump 261020 1538 1609 1612 1619
dodge 261022 1114@12 1120 1145 1147 1356 1401 1403 1404 1408
mill 261009 0317 0705 0709 0713 0731 0852 1303 1436
pie 261020 1156@7 1201 1209 1210 1211 1547 1551 1814 1817 1828 1830
coat 261023 1050 1052 1053 1226 1231 1235 1246 1408
radio 261021 0330 0334 0337 0342 0921 0943 1810 1812
market 260812 1030 0813.1253@5 0902.2052@4 0928.0801 0928.0809 1003.1828 1013.1102@1 1013.1104
yell 261018 0908 0911 0958 1003 1005 1008 1012 1015
insomnia 261023 0412 0420 1024.0347 1024.0401 1024.0500 1024.0528`;
const mail = String.raw`#T new|ты спишь?|u asleep?
T 261024.0214|ты спишь?|u asleep?
T 0216|ладно тупой вопрос я вижу что ты онлайн|ok dumb question i can see you're online
T 0219|у меня есть еда|i have food
T 0219|и пиво|and beer
T 0223|роза я буквально вижу как ты читаешь сообщения|rose i can literally see you reading my messages
rl 0224|Какая еда?|What food?
T 0225|а вот это сейчас было очень обидно|ok that actually hurt
T 0225|лазанья|lasagna
#C new|на всякий случай|just in case
C 1637|Рози, если мама спросит, ты у меня. Я понятия не имею с какого хрена ты у меня, поэтому придумай нам занятие и сообщи до шести.|Rosie if your mom asks you're at my place. I have no idea what the hell you're doing here so come up with something and let me know by six.
C 1821|Поздно. Мы с тобой учимся вязать.|Too late. We're learning to knit.
#P new|РЕЦЕПТ|RECIPE
P 2011|Роззи а ты не знаешь как убрать подписку на того мужчину с чучелами?? мне каждое утро идет что он сделал за день|Rosie do you know how to unsubscribe from the man who stuffs animals?? every morning i get a list of what he did that day
#E|фонарь|flashlight
rl 261018.2105|Если увидишь мой фонарик в машине, положи в бардачок, пожалуйста.|If you find my flashlight in the car put it in the glove box please.
E 261018.2112 ~thanks|его у твоей мамы ищи|ask your mom
rl 261018.2114|Итан. Откуда ты это знаешь?|Ethan. How do you know that?
E 261018.2118|из прессы|the press
#B|Re: удаление|Re: delete
rl 260604.0310|Билл, убери, пожалуйста, из моего профиля дату рождения.|Bill, can you please take my birthday off my profile?
B 260604.0612|Готово. До следующего года точно, потом опять может вылезти. С днём рождения, если сегодня.|Done. Good till next year, then it might come back. Happy birthday if it's today.
rl 260604.0634|Не сегодня. Спасибо.|Not today. Thanks.`;
for(const lang of ['ru','en']){
 const L=window.RS_TEXT[lang], f=L.forum, en=lang==='en', t=(a,b)=>en?b:a;
 const both=line=>{const [key,x,y]=line.split('|');return [key.split(' '),(t(x,y)||'').replace(/\\n/g,'\n')]};
 f.boards={admin:t('Объявления и помощь','Notices & help'),city:f.boards.city,roads:t('Дороги и авто','Roads & cars'),work:t('Работа и услуги','Jobs & services'),market:f.boards.market,lost:t('Бюро находок','Lost & found'),food:t('Еда и заведения','Food & dining'),dating:t('Знакомства','Personals'),music:t('Музыка и события','Music & events'),health:f.boards.health,night:t('Ночной трёп / Паранормальное','After hours / Paranormal'),flood:t('Флудилка','Off topic')};
 f.people={};
 const online=['rl','B','G','ke','H','E','v'];
 const area=[t('Центр','Downtown'),t('Эльм','Elm St'),t('у реки','Riverside'),t('Северная дорога','North Rd'),t('Риддлсайд','Riddleside')];
 const aliases={T:['TyLeR_666','Pierce_Official'],E:['big_E'],P:['PamPam']};
 for(const [i,row] of roster.split('\n').entries()){
   const [[id,n,joined,icon],sig]=both(row),nick=n.split('/')[+en]||n.split('/')[0],orig=f.users[nick]||{};
   f.people[id]={id,nick,joined,icon,old:aliases[id]||[],online:online.includes(id),sig:sig||orig.sig,
    place:({ju:t('Сиэтл','Seattle'),rl:area[4],T:area[4],jack:t('за девятым шоссе','off Hwy 9'),he:'—',wifi:area[1],A:'—',J:area[0],S:area[0],ke:area[4],su:area[4]})[id]||area[i%area.length],
    rank:id==='A'?t('Администратор','Administrator'):f.ranks[orig.r||(joined>'260801'?'new':joined<'120101'?'old':'local')],posts:[]};
 }
 function post(key,date,text){
  const [id,tm,...opts]=key,member=f.people[id];
  const stamp=tm.includes('.')?(tm.length===9?date.slice(0,2)+tm:tm):date+'.'+tm;
  let nick=member.nick;
  if(id==='T'&&stamp<'160101')nick=member.old[stamp<'130801'?0:1];
  if(id==='E'&&stamp<'160101')nick='big_E';
  if(id==='P'&&stamp<'261008.1511')nick='PamPam';
  const p={member,nick,text,stamp};
  for(const opt of opts){
   if(opt[0]==='@')p.img=+opt.slice(1);
   if(opt[0]==='>')p.quote=+opt.slice(1);
   if(opt[0]==='~')p.link=opt.slice(1);
   if(opt[0]==='e')p.edited=+opt.slice(1)||1;
   if(opt==='+')p.music=true;
  }
  return p;
 }
 for(const row of clocks.split('\n')){
   const [id,date,...stamps]=row.split(' '),th=f.threads.find(a=>a.id===id);
   if(th.b==='weird')th.b='night';
   if(id==='mill')stamps[0]+='@15';
   if(th.b==='market')th.t=t('Общая барахолка • старые объявления','Classifieds • general thread');
   th.old=stamps.includes('old');th.lock=th.old||stamps.includes('lock');
   th.posts=th.posts.map(([nick,body],i)=>{
    const u=Object.values(f.people).find(x=>x.nick===nick);
    const [tm,img]=stamps[i].split('@');
    return post([u.id,tm,img?'@'+img:''],date,id==='market'&&i===6?body.split('\n')[0]:body);
   });
 }
 let current;
 for(const line of log.split('\n').filter(Boolean)){
  const [a,value]=both(line);
  if(a[0][0]==='#'){
    const [k,b,date,v,...opts]=a;
    current={id:k.slice(1),b,date,t:value,views:+v,pin:opts.includes('pin'),old:opts.includes('old'),lock:opts.includes('lock')||opts.includes('old'),posts:[]};f.threads.push(current)
  }else {const msg=post(a,current.date,value);current.date=msg.stamp.slice(0,6);current.posts.push(msg)}
 }
 f.index=Object.fromEntries(f.threads.map(th=>[th.id,th]));
 f.index.vote.poll=[[t('Вернуть как было','Put it back'),28],[t('Поставить знак «Осторожно, Гаррисон»','Put up a “Beware of Garrison” sign'),42],[t('Указать дорогу к лесопилке','Put up directions to the mill'),9]];
 f.index.pizza.poll=[[t('Один кусок','One slice'),32],[t('Два, если в дождь','Two if it rains'),18],[t('Три','Three'),1],[t('Сначала дойди до дома','Make it home first'),55]];
 f.all=[];
 for(const a of f.threads){
   a.first=a.posts[0];a.last=a.posts.at(-1);
   a.posts.forEach((p,i)=>{
    p.at=i;p.topic=a.id;
    p.member.posts.push(p);f.all.push(p);
   });
 }
 const recent=(a,b)=>b.stamp.localeCompare(a.stamp);
 f.all.sort(recent);
 for(const u of Object.values(f.people)){
  u.posts.sort(recent);
  u.last=u.id==='A'?'180912.2031':u.id==='rl'?'261024.2348':u.posts[0].stamp;
 }
 f.inbox=[];
 for(const line of mail.split('\n').filter(Boolean)){
  const [a,body]=both(line);
  if(a[0][0]==='#')f.inbox.push({id:a[0].slice(1),subject:body,new:a.includes('new'),rows:[]});
  else f.inbox.at(-1).rows.push(post(a,'261024',body));
 }
 L.ledger.list.find(a=>a.id==='forum').d=t('Заглянуть в 12 разных тем, включая хотя бы одну из архива.','Visit 12 different threads, including one in the archive.');
}
})();
