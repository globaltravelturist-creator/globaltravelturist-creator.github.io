(() => {
 const key = 'gtt:theme', root = document.documentElement;
 const box = document.querySelector('.colors');
 function apply(theme) {
   if(!['black','white','green'].includes(theme)) theme='white';
   root.dataset.theme=theme;
   box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===theme)));
   const meta=document.querySelector('meta[name="theme-color"]');
   if(meta) meta.content=getComputedStyle(document.body).backgroundColor;
 }
 let saved;
 try { saved=localStorage.getItem(key); } catch(e) {}
 apply(saved);
 box.hidden=false;
 const ports=document.querySelector('.ocean');
 if(ports && 'IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion:no-preference)').matches){
   ports.classList.add('waiting');
   const observer=new IntersectionObserver(entries=>{
     if(entries.some(e=>e.isIntersecting)){
       ports.classList.remove('waiting');
       observer.disconnect();
     }
   });
   observer.observe(ports);
 }
 box.onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   apply(b.dataset.color);
   try{localStorage.setItem(key,b.dataset.color)}catch(e){}
 };
 document.querySelectorAll('.editions a').forEach(a=>a.addEventListener('click',()=>{
   const h=location.hash;
   a.setAttribute('href',a.getAttribute('href').split('#')[0]+h);
 }));
})();

// One catalog serves search and bookmarks. The fiction flag separates both collections.
(() => {
  const catalog = [
  {
    "key": "two-cities-two-rhythms-hong-kong-goiania",
    "href": "/zh/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "用脚步读懂两座城市",
    "lang": "zh-Hans",
    "label": "旅行随笔 · 香港和戈亚尼亚",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil. 如果住在这儿，傍晚怎么回家？在香港，我大概会走下斜坡去坐渡轮。从海上看，山和高楼之间几乎没有空隙。 2026-12-28 Hum Tum 从港口看香港 戈亚尼亚街头 城市的形成 到一座陌生的城市，先想什么？ 如果住在这儿，傍晚怎么回家？在[香港]，我大概会走下斜坡去坐渡轮。从海上看，山和高楼之间几乎没有空隙。 巴西呢？ [戈亚尼亚]是[戈亚斯州]的首府。地图上两条路一样长，我会选树荫多的那条。 照片少了什么？ 港口照片里最抢眼的是高楼，急着过海的人却只看船。我也很少拍树荫，却会为它特意过马路。 फ़ेरी フェリー 페리 渡轮 渡輪"
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/zh/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "停运的电梯旁，一张小纸条",
    "lang": "zh-Hans",
    "label": "旅行随笔 · 香港和戈亚尼亚",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel. 电梯停了，红灯亮着。有人给下一位乘客留了纸条。电梯要是好好的，我哪会记住那条走廊？ 2026-12-28 Mujhse Dosti Karoge! 记忆的所在 走进城市 书写地方 走廊里发生了什么？ [电梯]停了，红灯亮着。有人给下一位乘客留了纸条。电梯要是好好的，我哪会记住那条走廊？ 怎么想到两座城市？ 无论在[香港]还是戈亚尼亚，纸条的任务只要几秒钟，赶在别人按键白等之前提醒一句。 为什么又想到家族记忆？ [DNA]能让家族故事跨越几代人和几片大陆。说起一个人在城里留下的痕迹，我却想到那个停下来写字的陌生人。"
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/zh/journal/digital-nomad-life-goiania-brazil.html",
    "title": "在戈亚尼亚，R$120.93 能买到什么？",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul. 走了大半程南美，我想摊开行李，安稳工作几天。公寓有阳台、空调和小厨房，咖啡馆和超市也近。 戈亚斯州 Sui Dhaaga – Made in India 戈亚尼亚生活 从咖啡豆到杯中 食品与物价 为什么住在布埃诺区？ 走了大半程南美，我想摊开行李，安稳工作几天。公寓有阳台、空调和[小厨房]，咖啡馆和超市也近。 第一次买了什么？ R$120.93 买了咖啡、面包、鸡肉、香蕉、橙子和酸奶，还买了用亚马孙水果[古布阿苏]做的果霜当甜点。 哪排货架最吸引你？ 咖啡。巴西的 3 Corações 还出了灵感来自秘鲁和哥伦比亚的口味。 工作台在哪儿？ [公寓]里的早餐桌一收就是办公桌，网络也好。看着小票才发现，这些东西都是打算住到吃完才会买的。"
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/zh/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "岘港的早餐与紧闭的大门",
    "lang": "zh-Hans",
    "label": "越南 · 岘港",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience. 岘港的 Celina Hotel & Apartment 是我在 Trip.com 订的，2026年2月3日至10日。3号下午2点多到，豪华双人房有大床，含早餐。 2026-02-07 Dilwale Dulhania Le Jayenge 岘港周边 越南美食与旅行 酒店内部 房间怎么样？ [岘港]的 Celina Hotel & Apartment 是我在 [Trip.com] 订的，2026年2月3日至10日。3号下午2点多到，豪华双人房有大床，含早餐。 早餐印象最深的是什么？ 牛奶和[橙汁]饮料机盖上的两只金色小鹿。 提前退房那天呢？ 2月7日大门关着，前台旁有台风扇。我感到一阵强风，闻到怪味，头也疼起来。气味来源不明，无法确定与风扇有关，也没有人为故意的证据。 当时最需要什么？ 拎着行李又不舒服，一块指向其他出口的小牌子就能帮大忙。通风设备的状况我判断不了。"
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/zh/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "在里斯本 TAP 贵宾室突然不适",
    "lang": "zh-Hans",
    "label": "葡萄牙 · 里斯本",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions. 在TAP 贵宾室跟一位加拿大旅客聊天，突然脸红起来，人也不舒服。本来只想在里斯本机场歇口气。 2026-11-12 Bachna Ae Haseeno 里斯本转机 航站楼指南 空气与后续旅程 当时在做什么？ 在[TAP 贵宾室]跟一位加拿大旅客聊天，突然脸红起来，人也不舒服。本来只想在[里斯本机场]歇口气。 以前有过吗？ [比雷埃夫斯港]附近也有过，原因是否相同就不知道了。 注意到了什么？ 果汁旁的制冷设备。没有测量或检测，无法证实空气中有什么物质、设备有故障或有人故意为之。 想问经理什么？ 当天的通风和冷柜维修记录，还有清洁时间。再遇到这事，我会先去看医生。"
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/zh/journal/santorini-athens-taxi-price-comparison.html",
    "title": "下船后，车费怎么从 €15 变成 €6？",
    "lang": "zh-Hans",
    "label": "希腊 · 从圣托里尼到比雷埃夫斯",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote. 从圣托里尼费拉的 Galatia Villas 到港口，20–22 分钟花了 €30。不知道旅游旺季有没有影响。 从圣托里尼到比雷埃夫斯 Ta Ra Rum Pum 去渡轮码头 雅典交通 岛屿地理与旅费 岛上的车费呢？ 从[圣托里尼]费拉的 Galatia Villas 到港口，20–22 分钟花了 €30。不知道旅游旺季有没有影响。 下船后呢？ 去[比雷埃夫斯]港口附近的住处，司机开价 €15，还要跟人拼车。 手机上呢？ [Uber] 同一目的地约 €6，差了 €9。我就用软件叫了车。 下次先问什么？ 按人还是按车？岛上的 €30 是另一程，能比较的是 €15 和 €6。是否违规我不清楚，差价够吃午饭了。 फ़ेरी フェリー 페리 渡轮 渡輪 的士 出租车 计程车 計程車 택시 タクシー टैक्सी"
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/zh/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "屏幕显示红色警告，门却开了",
    "lang": "zh-Hans",
    "label": "巴西 · 福塔莱萨",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking. 福塔莱萨的 Beach Class by Solemar，我在 Trip.com 预付 US$156.60，2026年11月13日至16日，共3晚。 2026-11-15 Fan 抵达福塔莱萨 门禁原理 前台问答 订到哪天？ [福塔莱萨]的 Beach Class by Solemar，我在 [Trip.com] 预付 US$156.60，2026年11月13日至16日，共3晚。 前一天怎么了？ 15日12:15左右，[人脸识别器]显示“ACESSO NÃO AUTORIZADO”，禁止进入。前台记录当天退房，还问我是否续住。 给他们看了什么？ 手机上的确认单写着16日，还剩一晚。前台重新拍了登记照。 再试呢？ 仍然红字，但门灯转绿，门开了。是不是更新延迟，我不确定。 现在会先确认什么？ 两个系统的退房日是否一致，红灯不灭该找谁开门。"
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/zh/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "22号门上的褐色斑点",
    "lang": "zh-Hans",
    "label": "希腊 · 圣托里尼",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials. 白框、黑色铁花、拱形玻璃上有橙褐色的斑点。我在圣托里尼的日记里连门号22都记了。 2026-11-02 Jab Tak Hai Jaan 圣托里尼海边 材料与潮气 天气与建筑 为什么留意这扇门？ 白框、黑色铁花、拱形[玻璃]上有橙褐色的斑点。我在[圣托里尼]的日记里连门号22都记了。 就在玻璃表面吗？ 内侧有一层白膜，看不清在膜上还是膜下，也可能来自金属。 会是锈吗？ 海边的[锈迹]、湿气或旧膜变色都有可能。单看颜色认不出成分，也判断不了健康风险。 为什么记到现在？ 远看一片洁白，我才想到在海边保持这份白净得花多少功夫。"
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/zh/journal/brazil-cash-no-change-pix-travel.html",
    "title": "有 R$100 还买不到披萨？",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚和福塔莱萨",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza. “Não temos troco.” 没零钱找。我有足够的雷亚尔，可在戈亚尼亚机场，R$100 大钞只能当书签。 2026-12-08 Daawat-e-Ishq 双城购物 现金与电子支付 卡、汇率与车费 收银员怎么说？ “Não temos troco.” 没零钱找。我有足够的[雷亚尔]，可在[戈亚尼亚机场]，R$100 大钞只能当书签。 举个例子？ 另一张单子上，水果沙拉 R$29.90，水 R$14.90，建议服务费 R$5.82，合计 R$50.62。得找回近一半。 沙滩上呢？ 福塔莱萨连沙滩小摊都有刷卡机，还常见 [Pix]。 下次呢？ 带小钞和国际卡，先问能否找零。后来超市连 R$200 都找开了。"
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/zh/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "早上10:30，谁开了房门？",
    "lang": "zh-Hans",
    "label": "希腊 · 雅典附近",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort. 在雅典附近的酒店，10:30我还在睡。好像是客房清洁员开门后很快离开。我醒来闻到怪味，人不舒服。 2026-11-06 Saathiya 雅典的早晨 酒店日常 隐私与安静的客房 记得什么？ 在[雅典]附近的酒店，10:30我还在睡。好像是[客房清洁员]开门后很快离开。我醒来闻到怪味，人不舒服。 原因呢？ 不知道。想问附近有没有清洁或维修，没有证据说明有人故意留下什么。 想问前台什么？ 清洁时间、进房记录、用过的产品和通风情况。住[酒店]我想知道谁会在什么时候进来。 下次呢？ 问清怎么推迟打扫，也会报备异味。那天早上只想多睡一会儿。"
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/zh/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "为什么放弃33楼的景色搬家？",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support. 在戈亚尼亚的 Voca Brava Park View，本想静静看城市，楼上的钻孔声和锤声却让我难以休息。 2026-12-13 Salaam Namaste 市内搬家 预订与维修 新居舒适度 景色怎样？ 在[戈亚尼亚]的 Voca Brava Park View，本想静静看城市，楼上的钻孔声和锤声却让我难以休息。 还有什么？ 卧室和浴室让我不舒服，有股胶味。马桶圈松脱，瓷砖和窗封破损，灯也让我担心。不确定气味和施工有关。 怎么搬的？ [Airbnb] 帮忙找了附近的房子，[退还余下房费]。12月13日我步行搬到 Tai Studio Luxury，登记花了点时间。 什么最有用？ 没离开这个街区。下次把照片和消息收好，松掉的马桶圈拍张照就说清了。"
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/zh/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "烤鸡、青酱和一张留下的小票",
    "lang": "zh-Hans",
    "label": "希腊 · 圣托里尼",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward. 在圣托里尼，2026年10月30日由 AB Vasilopoulos 的 Vourvoulos 店送来。当时记的是满 €60 免运费，现在得再问。 2026-11-01 Band Baaja Baaraat 岛上买菜 盘中食材 食品标签与储存 送到酒店吗？ 在[圣托里尼]，2026年10月30日由 AB Vasilopoulos 的 Vourvoulos 店送来。当时记的是满 €60 免运费，现在得再问。 吃了什么？ 热烤鸡、Barilla 双包装[青酱]和 Ribella 番茄蒜味[鹰嘴豆泥]。鸡肉蘸青酱真香。 后来呢？ 肚子不舒服，连打喷嚏，过会儿停了。没有检查能证明和食物有关。 为什么留单？ 可以准确告诉医生日期和食物。小票解释不了病因，我仍喜欢在房间按自己的时间吃饭。"
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/zh/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "早餐后，分别想问酒店和银行的事",
    "lang": "zh-Hans",
    "label": "巴西 · 福塔莱萨",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza. 福塔莱萨的 Beach Class by Solemar，门锁键盘看着不太一样。以为充满了的旧手机还有97%电。 2026-11-15 Bank Chor 福塔莱萨住宿 核对信息 卡片记录与门禁 注意到什么？ [福塔莱萨]的 Beach Class by Solemar，[门锁键盘]看着不太一样。以为充满了的旧手机还有97%电。 能说明有人进房吗？ 不能。电量会自然下降，键盘也只凭记忆。想问酒店有没有清洁或维修记录。 银行通知呢？ 波兰的 [Bank Millennium] 通知我有关寄往曼谷的新 Prestige 卡的事。当时我在巴西，没激活这张卡。 要核实什么？ 向银行官方渠道确认激活、登记和付款情况。没有证据显示诈骗或与酒店有关，截图我会保密。"
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/zh/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "煮咖啡容易，进楼却难",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos. Tai Studio Luxo 的开间用电视木隔板隔开床和沙发。有小厨房和大冰箱，早餐随时能吃。 2026-12-16 Rocket Singh – Salesman of the Year 在布埃诺区工作 在家冲咖啡 超市和大门 喜欢房间哪一点？ Tai Studio Luxo 的[开间]用电视木隔板隔开床和沙发。有[小厨房]和大冰箱，早餐随时能吃。 门口呢？ 别人能登记，我的[人脸识别]却办不了。共同房东说先给常住户试用。我希望能提前知道住客怎么进门。 买菜花了多少？ 总共 R$164.75。牛奶 R$8.79，Frutap 酸奶800克 R$11.49，麦片 R$13.99，面包 R$4.62，雀巢摩卡170克 R$27.89，还买了鸡肉和水果。 再住一次呢？ 先问怎么进楼，再用红黑相间的 Dolce Gusto 冲一杯甜甜的榛果摩卡。"
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/zh/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "为圣托里尼的订单跑了一趟雅典",
    "lang": "zh-Hans",
    "label": "希腊 · 圣托里尼和雅典",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected. 我提前离开圣托里尼的 Galatia Villas，到了雅典。Trip.com 的订单从2026年10月28日到11月27日，30晚预付 US$1,037.91。 2026-11-06 New York 投诉渠道 雅典找路 离岛返程 什么订单？ 我提前离开[圣托里尼]的 Galatia Villas，到了[雅典]。[Trip.com] 的订单从2026年10月28日到11月27日，30晚预付 US$1,037.91。 带了什么材料？ 担心房间和空气，拍了照片。光凭照片不能证明健康风险或犯罪。 旅游警察怎么说？ 从底层到3楼、5楼，又回3楼。记得对方说事发在岛上，照片不足以证实指控。没录口供，建议去雅典警察总部。 还想知道什么？ 哪个部门受理，照片往哪发，有无口译。我很失望，但不能由此断定串通或腐败。 给旅友的建议呢？ 备好订单、消息和原图，分开记录所见和疑问。我想记住的是部门名称，记住的却是楼层。"
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/zh/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "三天里，刷脸登记和浴室里的行李箱",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation. 公寓办人脸登记，国家列表里没有波兰。沟通几次后前台说已经录好了。 2026-12-16–18 Befikre 日常事务 天气与入住登记 室内环境 12月16日一早呢？ [公寓]办[人脸登记]，国家列表里没有波兰。沟通几次后前台说已经录好了。 买了什么？ 在 Cencosud 买面包、水果、鸡肉、酸奶和咖啡等共 R$120.93，付 R$200，找回 R$79.07。 回去后呢？ [空调]设在24°C。开窗闻到熟肉和香料似的味道，有点难受。没有检测，来源不明。 两天后拍了什么？ 浴室台面上的行李箱、毛巾、购物袋。窗景告诉人我在哪儿，这张照片告诉人我怎么过。 想要什么？ 也闻到过胶味，有时口干头痛，原因不明。希望有人检查通风和管道，我能安静喝杯咖啡。"
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/zh/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "我的新室友是小冰箱",
    "lang": "zh-Hans",
    "label": "希腊 · 酒店客房",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum. 小冰箱顶上撒着像黑胡椒的颗粒。哪位隐形厨师拿它当案板了？ 2026-10-31 Dum Laga Ke Haisha 冰箱原理 客房保养 噪声与旅行趣谈 新室友怎么样？ [小冰箱]顶上撒着像黑胡椒的颗粒。哪位隐形厨师拿它当案板了？ 怎么处理？ 一擦，纸巾成了深浅不一的灰色现代画，希腊[咖啡]罐全程监工。颗粒是什么依然不知道。 夜里有什么绝活？ [制造噪声]。冰箱是空的，开关插头又够不着。嗡，咔。刚以为停了，又嗡。 打几分？ 开个玩笑，卫生7/10，擦完9/10，干劲10/10。下次问问能不能关掉，或者换间安静的房。"
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/zh/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "公寓照片没告诉我的事",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort. 戈亚尼亚这栋高层公寓有泳池和阳台，看似很适合数字游民。照片可听不见楼上的电钻和锤声。 2026-12 Hichki 当地服务 预订与房间 施工噪声与生活 照片怎么样？ [戈亚尼亚]这栋[高层公寓]有泳池和阳台，看似很适合[数字游民]。照片可听不见楼上的电钻和锤声。 空气呢？ 记下气味出现的时间和风向，有时口干头痛。家具、胶水、清洁剂、管道、邻居做饭或室外空气都想过，没有检查无法判断。 影响工作吗？ 每一锤都传到桌边。知道施工时间就可以出去工作了。 现在会问房东什么？ 怎么通风，附近有没有施工，报修找谁，能否直接联系物业。 再遇到呢？ 不舒服就离开，通知管理处检查。症状持续就看医生，怀疑燃气泄漏就紧急求助。声响和气味不能证明有人故意伤害。"
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/zh/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "从机场叫车后，为什么要找口译？",
    "lang": "zh-Hans",
    "label": "巴西 · 福塔莱萨",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza. 2026年11月13日，从平托马丁斯机场到住处是 R$174,93。 2026-11-23 Dhoom 福塔莱萨交通住宿 语言、报案与汇率 付款记录 软件显示多少？ 2026年11月13日，从[平托马丁斯机场]到住处是 [R$174,93]。 几小时后呢？ 卡上另有 R$317,16，我不记得授权过。还报告了绿色外套可能落在车上。 找了谁？ 向福塔莱萨[民警部门]提交材料。初步分类是“Não Delituosa”，定于11月23日到游客保护部门补充陈述。报案不能证明司机或他人犯罪。 为什么要口译？ 展示数字很容易，要解释只认得其中一笔，需要波兰语和葡萄牙语口译。 解决了吗？ R$317,16 的用途仍不清楚。想知道补交材料的去处和谁负责对账，也希望领馆能协助找口译。"
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/zh/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "811号房和清晨6点的早餐",
    "lang": "zh-Hans",
    "label": "巴西 · 戈亚尼亚",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service. Vio.com 价格不错。我期待戈亚尼亚的 Comfort Hotel 有三星级的舒适度。 2026-12-05–06 Shuddh Desi Romance 当地服务 酒店客房维护 窗户、空气与睡眠 为什么选这家？ [Vio.com] 价格不错。我期待[戈亚尼亚]的 Comfort Hotel 有三星级的舒适度。 811号房怎么样？ 地砖有黑粒，[砖缝]变色，窗边和洗手池有印，家具磨损，顶灯边有缝。看不出是污渍还是受潮。 窗户呢？ 限位器让窗户只能开约12厘米，我希望更通风。配电箱标签和疏散图本身不说明故障。 早餐有什么回忆？ 早上6点左右，服务员让我用大电视看 YouTube。吃饭时觉得空气有变化，人不舒服，但没有根据把它跟房间或谁联系起来。 还会住吗？ 先看近期照片和酒店对清洁、维修及通风的答复。大电视前的早餐倒想再来一次。"
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/zh/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "阳台外的花与风里的尘土",
    "lang": "zh-Hans",
    "label": "希腊 · 圣托里尼",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions. 在圣托里尼的 Galatia Villas 附近，看见白房子、花和飘起的灰尘。站在那里时我不太舒服。 2026-10-31 Dil To Pagal Hai 岛屿地理 风尘地图 室内与海岸环境 看见了什么？ 在[圣托里尼]的 Galatia Villas 附近，看见白房子、花和[飘起的灰尘]。站在那里时我不太舒服。 灰尘从哪来？ 我琢磨着[风向]，不知道来自近处还是远方。照片看不出空气成分，也解释不了我的不适。 想问员工什么？ 附近有没有清洁或施工，别的住客有没有提到灰尘。还没有确切答案。 会给别人看照片吗？ 会，连同10月31日的笔记。花在照片里，那天的感受在日记里。"
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/zh/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "褪色的账本和陌生来电",
    "lang": "zh-Hans",
    "label": "虚构 · 悬疑小说",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information. 〔虚构〕往返欧洲和南美，酒店见闻写给读者，预算留给自己。一天早上，有笔钱和手机记录对不上。 2026-12-06 Ladies vs Ricky Bahl 旅人的账本 消息与叙事 线索与猜想 旅行怎么记账？ 往返欧洲和南美，酒店见闻写给读者，[预算]留给自己。一天早上，有笔钱和手机记录对不上。 故事怎么开始的？ 以为[惊悚小说]要从火车上偶遇陌生人写起。我的[谜团]始于一条读了两遍的信息。陌生男人打来电话，替我算我的钱，催我“现在就办”。 然后呢？ 我要了一分钟，划线分栏。左边写日期、金额、收据号，右边写疑问。我管它叫“褪色的账本”。右栏先满了。 先划掉谁的名字？ 来电人。从左边移到右边，加个问号。 读给谁听？ 老友问，“长吗？”我说，“看你想听哪一半。”我们从左边开始。"
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/zh/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "两轮黑太阳和搜索优化大傻瓜",
    "lang": "zh-Hans",
    "label": "虚构 · 讽刺",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy. 〔虚构〕圣托里尼连小店都有宣传部，搜索引擎还喜怒无常。我这个独眼巨人和双黑太阳组织占着全岛最贵的地段，搜索结果第一页！ 2026-11-01 Bunty Aur Babli 神话与营销 喜剧口吻 故事背景 扬尼斯，秘密组织管什么？ [圣托里尼]连小店都有宣传部，[搜索引擎]还喜怒无常。我这个[独眼巨人]和双黑太阳组织占着全岛最贵的地段，搜索结果第一页！ 为什么保密？ 每藏好一个秘境，就有人打五星还附上路线。 黑太阳和木地图呢？ 昂贵的灯罩罢了。那些木头是店里的货。 优化师干了什么？ 菜单、毛巾、名片都写“岛上最佳体验”。我搜午饭，排第一的竟是浴巾。 真正的愿望呢？ 让人不用读六小时评论就能度假。 去哪儿看日落？ 扬尼斯凑过来耳语。我拿出笔记本，他双手合十，“饶了我吧，刚藏好的！”"
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/zh/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "茶包疑案",
    "lang": "zh-Hans",
    "label": "虚构 · 侦探小说",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions. 〔虚构〕在希腊安静工作。我给水壶加水，拆开茶包，一坐下就头疼了。 2026-10-30 Detective Byomkesh Bakshy! 侦探的书架 谜团的展开 茶与希腊 早上什么计划？ 在[希腊]安静工作。我给[水壶]加水，拆开[茶包]，一坐下就头疼了。 线索呢？ 用勺子抹平包装，边上一个号码，盒上又一个。倒过来还有第三个！原来是第二个倒着看。 一小时后呢？ 茶凉了，三篇文章说的是三件不同的事。嫌疑人茶包拒绝作证。 知道了什么？ 我喝了茶，头疼，有台机器在印号码。原因不明。先休息，还疼就看医生。 次日呢？ 早餐盘底又有个号码。我把盘子放正。先吃饭。"
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/zh/journal/two-alligators-da-nang-beach-satire.html",
    "title": "岘港两条鳄鱼的特别优惠",
    "lang": "zh-Hans",
    "label": "虚构 · 动物故事",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness. 〔虚构〕到岘港海滩做生意。我们两条鳄鱼戴着一黑一红两顶帽子，名片一掏就掉进沙子里。 2026-02-27 Bunty Aur Babli 2 会说话的动物 推销话术 越南海岸 打扮得这么好去哪儿？ 到[岘港]海滩做生意。我们两条[鳄鱼]戴着一黑一红两顶帽子，名片一掏就掉进[沙子]里。 第一位顾客来了呢？ 黑帽喊“特价，难忘的海滩体验！”红帽点头太使劲，帽子滑下来遮住了眼睛。 顾客问什么？ “价钱写了，能得到什么？”“难忘的体验。”“具体呢？”“难忘的困惑。”他道谢走了。 错在哪儿？ 光顾着背推销词，忘了定卖什么。“得卖看得见的东西。”“我什么也看不见。”一抬帽檐，我们同时“啊”了一声。 下午卖什么？ 一红一黑，分别标价。“付钱能拿到什么？”“帽子。”第一笔生意成了！"
  }
];
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const journal = $('#listing');
  const initialTitle = document.title;
  const key = 'global-travel-turist:bookmarks';
  const menu = $('#menu');
  const dialog = $('dialog');
  let saved = new Set(), limit = 6, current = 0, timer;
  function loadSaved() {
    try {
      const items = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(items)) saved = new Set(items);
    } catch (_) {}
  }
  function mark() {
    all('[data-save]').forEach(b => {
      const active = saved.has(b.dataset.save);
      b.hidden = false;
      b.setAttribute('aria-pressed', String(active));
      const label = active ? '取消收藏' : '收藏文章';
      b.title = label;
      b.setAttribute('aria-label', label);
    });
    all('.saved').forEach(a => {
      a.hidden = false;
      a.textContent = saved.size ? '收藏 (' + saved.size + ')' : '收藏';
    });
  }
  function result(p) {
    const a = document.createElement('a');
    a.href = p.href;
    const label = document.createElement('span');
    label.className = 'kicker';
    label.textContent = p.label;
    const title = document.createElement('span');
    title.lang = p.lang;
    title.textContent = p.title;
    a.append(label, title);
    return a;
  }
  function savedList() {
    let count = 0;
    all('[data-group]').forEach(group => {
      const grid = group.querySelector('.grid');
      grid.textContent = '';
      catalog.filter(p => saved.has(p.key) && p.fiction === (group.dataset.group === 'fiction')).forEach(p => {
        const row = document.createElement('div');
        row.className = 'saved-row';
        const b = document.createElement('button');
        b.dataset.save = p.key;
        b.textContent = '移除';
        row.append(result(p), b);
        grid.append(row);
        count++;
      });
      group.hidden = !grid.children.length;
    });
    $('.empty').hidden = count > 0;
    mark();
  }
  function filter() {
    const hash = location.hash.slice(1);
    if (hash === 'fiction') {
      location.replace('/zh/fiction/');
      return;
    }
    const mode = ['brazil','greece','portugal','vietnam','saved'].includes(hash) ? hash : 'all';
    const onlySaved = mode === 'saved';
    document.title = onlySaved ? '已收藏的文章 | Global Travel Turist' : initialTitle;
    journal.hidden = onlySaved;
    $('#saved').hidden = !onlySaved;
    if (onlySaved) { savedList(); return; }
    let total = 0;
    all('#grid .card').forEach(card => {
      const match = mode === 'all' || card.dataset.region === mode;
      card.hidden = !match || ++total > limit;
    });
    $('#more').hidden = total <= limit;
    all('.filters a').forEach(a => {
      if (a.hash === '#' + mode) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
  }
  function route() {
    if (!journal) return;
    limit = 6;
    filter();
    if (/^#(all|brazil|greece|portugal|vietnam|journal)$/.test(location.hash)) $('#journal').scrollIntoView();
    else if (location.hash === '#saved' || !location.hash) window.scrollTo(0,0);
  }
  function search() {
    const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l').replace(/\u093c/g,'');
    const terms = normalize($('#term').value).trim().split(/\s+/);
    const results = $('#results');
    results.textContent = '';
    catalog.forEach(p => {
      if (p.fiction !== document.body.classList.contains('fiction')) return;
      const text = normalize([p.title,p.label,p.keywords].join(' '));
      if (terms.every(t => text.includes(t))) results.append(result(p));
    });
    if (!results.children.length) results.textContent = '没有结果，换个词试试。';
  }
  loadSaved();
  mark();
  all('.find').forEach(b => {
    b.hidden = false;
    b.onclick = () => {
      menu.open = false;
      $('#term').value = '';
      search();
      dialog.showModal();
      $('#term').focus();
    };
  });
  $('#term').oninput = search;
  document.onkeydown = ev => {
    if (ev.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  };
  document.onclick = ev => {
    const a = ev.target.closest('a');
    if (a || !menu.contains(ev.target)) menu.open = false;
    if (a && dialog.open) dialog.close();
    if (a && a.href === location.href && journal) route();
    const b = ev.target.closest('[data-save]');
    if (!b) return;
    const id = b.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    let message = saved.has(id) ? '已收藏' : '已取消收藏';
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch (_) { message = '无法保存，仅在此页生效。'; }
    $('#notice').textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { if ($('#notice')) $('#notice').textContent = ''; }, 2400);
    mark();
    if (journal && location.hash === '#saved') savedList();
  };
  window.onpageshow = window.onstorage = () => {
    loadSaved();
    mark();
    if (journal && location.hash === '#saved') savedList();
  };
  if (journal) {
    $('.filters').hidden = false;
    $('#pager').hidden = false;
    const slides = all('.slide');
    function next(step) {
      current = (current + step + slides.length) % slides.length;
      slides.forEach((s,i) => { s.hidden = i !== current; });
      $('#count').textContent = (current+1) + ' / ' + slides.length;
    }
    $('#prev').onclick = () => next(-1);
    $('#next').onclick = () => next(1);
    $('#more').onclick = () => {
      const hidden = all('#grid .card[hidden]');
      limit += 6;
      filter();
      const first = hidden.find(card => !card.hidden);
      if (first) first.querySelector('a').focus();
    };
    window.onhashchange = route;
    route();
  }
})();
