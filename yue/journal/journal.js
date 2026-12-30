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
    "href": "/yue/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "兩座城，行過至知有咩唔同",
    "lang": "yue-Hant",
    "label": "旅行隨筆 · 香港同戈亞尼亞",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil. 如果住喺度，傍晚點返屋企呢？喺香港，我可能會行落斜路搭渡輪。出到海先睇得清，山同高樓之間得嗰少少位。 2026-12-28 Hum Tum 喺碼頭睇香港 戈亞尼亞街頭 城市點形成 去到陌生城市會諗咩先？ 如果住喺度，傍晚點返屋企呢？喺[香港]，我可能會行落斜路搭渡輪。出到海先睇得清，山同高樓之間得嗰少少位。 巴西又點？ [戈亞尼亞]係[戈亞斯州]首府。地圖上兩條路一樣長，我會揀多樹蔭嗰條。 張相影漏咗啲咩？ 海港相最搶眼係高樓，趕住過海就淨係見到隻船。樹蔭我好少影，但為咗遮蔭我會特登過馬路。 फ़ेरी フェリー 페리 渡轮 渡輪"
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/yue/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "升降機停咗，旁邊多咗張字條",
    "lang": "yue-Hant",
    "label": "旅行隨筆 · 香港同戈亞尼亞",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel. 升降機停咗，着住紅燈。有人留低張字條畀下一個人。部𨋢冇壞嘅話，邊個會記得條走廊？ 2026-12-28 Mujhse Dosti Karoge! 記憶喺邊度 走入城市 寫低一個地方 走廊發生咩事？ [升降機]停咗，着住紅燈。有人留低張字條畀下一個人。部𨋢冇壞嘅話，邊個會記得條走廊？ 點解諗起兩座城？ 無論喺[香港]定戈亞尼亞，張紙幾秒就幫到人，等人唔使撳完掣白等。 點解又諗到屋企人？ [DNA]可以帶住家族故事跨過幾代人、幾個大洲。一講到喺城市留低嘅痕跡，我就諗起停低寫字嗰個陌生人。"
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/yue/journal/digital-nomad-life-goiania-brazil.html",
    "title": "喺戈亞尼亞，R$120.93 買到啲咩？",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul. 喺南美行咗一輪，想攤開行李，定落嚟做幾日嘢。間屋有露台、冷氣同小廚房，附近有咖啡店同超市。 戈亞斯州 Sui Dhaaga – Made in India 戈亞尼亞生活 由咖啡豆到一杯咖啡 食品同物價 點解揀布埃諾區？ 喺南美行咗一輪，想攤開行李，定落嚟做幾日嘢。間屋有露台、冷氣同[小廚房]，附近有咖啡店同超市。 頭一次買咗咩？ R$120.93 買咗咖啡、麵包、雞肉、香蕉、橙同乳酪，仲有用亞馬遜水果[古布阿蘇]整嘅果蓉做甜品。 邊行貨架睇得最耐？ 咖啡嗰行。巴西牌子 3 Corações 仲有秘魯同哥倫比亞風味。 喺邊度開工？ [屋苑]入面張早餐枱一執就變辦公枱，上網又快。望返張單，樣樣都係打算住到食晒先會買嘅嘢。"
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/yue/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "峴港嘅早餐同閂埋咗嘅大門",
    "lang": "yue-Hant",
    "label": "越南 · 峴港",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience. 峴港間 Celina Hotel & Apartment 係喺 Trip.com 訂，2026年2月3至10號。3號下晝2點幾到，豪華雙人房有張大床，包早餐。 2026-02-07 Dilwale Dulhania Le Jayenge 峴港附近 越南美食同旅遊 酒店入面 間房點呀？ [峴港]間 Celina Hotel & Apartment 係喺 [Trip.com] 訂，2026年2月3至10號。3號下晝2點幾到，豪華雙人房有張大床，包早餐。 早餐最記得咩？ 牛奶同[橙汁]機個蓋上面嗰兩隻金色鹿仔。 提早退房嗰朝呢？ 2月7號大門閂咗，接待處旁邊有把風扇。有陣大風吹埋嚟，我聞到怪味，跟住頭痛。唔知啲味邊度嚟，同風扇有冇關，亦冇證據話有人特登咁做。 嗰刻最想要咩？ 挽住行李又唔舒服，有塊牌指去另一個出口就好。通風設備有冇問題，我唔識判斷。"
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/yue/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "喺里斯本 TAP 貴賓室突然唔舒服",
    "lang": "yue-Hant",
    "label": "葡萄牙 · 里斯本",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions. 喺TAP 貴賓室同加拿大旅客傾緊偈，突然塊面紅晒，個人唔舒服。本來只係想喺里斯本機場唞吓。 2026-11-12 Bachna Ae Haseeno 里斯本轉機 客運大樓指南 空氣同下一程 嗰陣做緊咩？ 喺[TAP 貴賓室]同加拿大旅客傾緊偈，突然塊面紅晒，個人唔舒服。本來只係想喺[里斯本機場]唞吓。 之前試過未？ 喺[比雷埃夫斯港]附近都試過，唔知係咪同一個原因。 留意到咩？ 果汁旁邊嘅製冷設備。冇量度過，亦冇證據話空氣有異物、部機壞咗或者有人有心咁做。 想問經理咩？ 當日通風同雪櫃維修紀錄，仲有清潔時間。再有下次我會先睇醫生。"
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/yue/journal/santorini-athens-taxi-price-comparison.html",
    "title": "落船後，車費點由 €15 變咗 €6？",
    "lang": "yue-Hant",
    "label": "希臘 · 由聖托里尼去比雷埃夫斯",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote. 由聖托里尼費拉嘅 Galatia Villas 去碼頭，20–22 分鐘要 €30。唔知同旺季有冇關。 由聖托里尼去比雷埃夫斯 Ta Ra Rum Pum 去渡輪碼頭 雅典交通 島嶼地理同旅費 島上幾錢？ 由[聖托里尼]費拉嘅 Galatia Villas 去碼頭，20–22 分鐘要 €30。唔知同旺季有冇關。 落船呢？ 去[比雷埃夫斯]碼頭附近嘅住處，司機開價 €15，仲要同人夾車。 個程式又點？ [Uber] 去同一度大約 €6，慳 €9。我就用程式叫車。 下次問咩先？ 係每位定成架車？島上 €30 係另一程，要比就比 €15 同 €6。唔知有冇違規，差額夠食個晏。 फ़ेरी フェリー 페리 渡轮 渡輪 的士 出租车 计程车 計程車 택시 タクシー टैक्सी"
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/yue/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "個畫面出紅字，道門反而開咗",
    "lang": "yue-Hant",
    "label": "巴西 · 福塔萊薩",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking. 福塔萊薩嘅 Beach Class by Solemar，喺 Trip.com 預付 US$156.60，2026年11月13至16號住3晚。 2026-11-15 Fan 抵達福塔萊薩 門禁點運作 問前台嘅問題 訂到幾時？ [福塔萊薩]嘅 Beach Class by Solemar，喺 [Trip.com] 預付 US$156.60，2026年11月13至16號住3晚。 早一日發生咩事？ 15號12:15左右，[人面識別機]出咗「ACESSO NÃO AUTORIZADO」，唔畀入。前台紀錄係當日退房，問我有冇續住。 畀咗咩佢哋睇？ 手機訂單寫住16號，仲有一晚。前台再幫我影相登記。 再試呢？ 都係紅字，但門燈轉綠，開到門。唔肯定係咪更新慢。 而家會問咩？ 兩邊退房日期啱唔啱，仲係紅燈搵邊個開門。"
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/yue/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "22號門啲啡色漬",
    "lang": "yue-Hant",
    "label": "希臘 · 聖托里尼",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials. 白框黑鐵花，拱形玻璃有啲橙啡色漬。喺聖托里尼本日記連門牌22號都寫低咗。 2026-11-02 Jab Tak Hai Jaan 聖托里尼海邊 物料同濕氣 天氣同建築 點解留意道門？ 白框黑鐵花，拱形[玻璃]有啲橙啡色漬。喺[聖托里尼]本日記連門牌22號都寫低咗。 喺玻璃面？ 入面有層白膜，睇唔出喺上面定下面，亦可能係金屬染到。 會唔會生鏽？ 海邊嘅[鏽漬]、濕氣或者舊膜變色都有可能。靠顏色睇唔出成分同健康風險。 點解仲記得？ 遠睇白雪雪，嗰日先諗到喺海邊保養到咁白要幾多工夫。"
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/yue/journal/brazil-cash-no-change-pix-travel.html",
    "title": "有 R$100 都買唔到薄餅？",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞同福塔萊薩",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza. 「Não temos troco.」冇錢找。袋裏面有夠雷亞爾，喺戈亞尼亞機場張 R$100 只可以做書籤。 2026-12-08 Daawat-e-Ishq 兩地購物 現金同電子支付 卡、匯率同車費 收銀點講？ 「Não temos troco.」冇錢找。袋裏面有夠[雷亞爾]，喺[戈亞尼亞機場]張 R$100 只可以做書籤。 例如呢？ 另一張單，生果沙律 R$29.90，水 R$14.90，建議服務費 R$5.82，埋單 R$50.62，要找近一半。 沙灘呢？ 福塔萊薩連沙灘小販都有碌卡機，[Pix] 亦周圍見到。 下次呢？ 帶散紙同國際信用卡，先問有冇得找。之後超市連 R$200 都找得開。"
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/yue/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "朝早10:30，邊個開咗房門？",
    "lang": "yue-Hant",
    "label": "希臘 · 雅典附近",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort. 喺雅典附近間酒店，10:30我仲瞓緊。好似係房務員開門，冇幾耐就走咗。醒嚟聞到怪味，個人唔舒服。 2026-11-06 Saathiya 雅典嘅早上 酒店日常 私隱同安靜嘅房間 記得啲咩？ 喺[雅典]附近間酒店，10:30我仲瞓緊。好似係[房務員]開門，冇幾耐就走咗。醒嚟聞到怪味，個人唔舒服。 知唔知咩原因？ 唔知。想問附近有冇清潔維修，亦冇證據話有人特登留低啲嘢。 想問前台咩？ 清潔時間、入房紀錄、用過咩同通風情況。住[酒店]想知邊個幾時會入嚟。 下次呢？ 問清楚點延遲執房，亦會報返陣味。嗰朝真係想瞓多陣。"
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/yue/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "點解捨得搬走，唔要33樓個景？",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support. 喺戈亞尼亞嘅 Voca Brava Park View，本想慢慢睇市景，樓上又鑽又揼，冇得唞。 2026-12-13 Salaam Namaste 市內搬屋 預訂同維修 新屋舒適度 個景點？ 喺[戈亞尼亞]嘅 Voca Brava Park View，本想慢慢睇市景，樓上又鑽又揼，冇得唞。 仲有咩？ 睡房同浴室令人唔舒服，有陣膠水味。廁板甩咗，磚同窗邊膠條爛咗，盞燈都令我擔心。唔知陣味關唔關工程事。 點搬？ [Airbnb] 幫手搵附近住宿，[退返剩低房租]。12月13號行去 Tai Studio Luxury，登記搞咗一陣。 最幫到手係咩？ 唔使搬離呢區。下次收好相同訊息，塊廁板影張相就講得清。"
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/yue/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "燒雞、青醬同一張留低嘅單",
    "lang": "yue-Hant",
    "label": "希臘 · 聖托里尼",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward. 喺聖托里尼，2026年10月30號由 AB Vasilopoulos 嘅 Vourvoulos 店送嚟。當時記低滿 €60 免運費，依家要再問。 2026-11-01 Band Baaja Baaraat 島上買餸 碟上食材 食品標籤同保存 送到酒店？ 喺[聖托里尼]，2026年10月30號由 AB Vasilopoulos 嘅 Vourvoulos 店送嚟。當時記低滿 €60 免運費，依家要再問。 食咗咩？ 熱辣辣燒雞、Barilla 孖裝[青醬]同 Ribella 番茄蒜味[鷹嘴豆蓉]。燒雞配青醬好夾。 之後呢？ 肚唔舒服，係咁打乞嗤，過一陣停咗。冇做檢查，唔知關唔關食物事。 點解留單？ 睇醫生可以講清楚日期同食物。張單解釋唔到原因，我仍然鍾意喺房想幾時食就幾時食。"
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/yue/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "食完早餐，有嘢想分開問酒店同銀行",
    "lang": "yue-Hant",
    "label": "巴西 · 福塔萊薩",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza. 福塔萊薩間 Beach Class by Solemar 嘅門鎖鍵盤好似唔同咗。以為充滿電嘅舊手機得返97%。 2026-11-15 Bank Chor 福塔萊薩住宿 核對訊息 卡紀錄同門禁 見到咩？ [福塔萊薩]間 Beach Class by Solemar 嘅[門鎖鍵盤]好似唔同咗。以為充滿電嘅舊手機得返97%。 即係有人入過房？ 唔可以咁講。電會自己跌，鍵盤都係靠記憶。想問有冇執房或者維修紀錄。 銀行通知呢？ 波蘭 [Bank Millennium] 提到寄去曼谷張新 Prestige 卡。當時我喺巴西，冇開過卡。 想查咩？ 經銀行正式渠道問開卡、登記同付款。冇證據話係詐騙或者同酒店有關，截圖唔會公開。"
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/yue/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "沖咖啡易，入大廈難",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos. Tai Studio Luxo 嘅開放式單位用電視木板隔開張床同梳化。有小廚房同大雪櫃，幾時食早餐都得。 2026-12-16 Rocket Singh – Salesman of the Year 喺布埃諾區做嘢 屋企沖咖啡 超市同大門 最鍾意間房邊度？ Tai Studio Luxo 嘅[開放式單位]用電視木板隔開張床同梳化。有[小廚房]同大雪櫃，幾時食早餐都得。 門口呢？ 人哋登記到，我就搞唔到[人面識別]。協助出租嘅房東話先畀長住戶試。我想早啲知短租客點入。 買餸幾錢？ 共 R$164.75。奶 R$8.79，Frutap 乳酪800克 R$11.49，穀麥 R$13.99，麵包 R$4.62，雀巢摩卡170克 R$27.89，仲有雞肉同生果。 再住呢？ 問清點入門先，再用紅黑色 Dolce Gusto 沖杯甜甜哋嘅榛子摩卡。"
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/yue/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "為咗聖托里尼張訂單走去雅典",
    "lang": "yue-Hant",
    "label": "希臘 · 聖托里尼同雅典",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected. 我提早離開聖托里尼間 Galatia Villas，去到雅典。喺 Trip.com 訂咗2026年10月28到11月27號，30晚預付 US$1,037.91。 2026-11-06 New York 投訴渠道 喺雅典搵路 離島回程 邊張單？ 我提早離開[聖托里尼]間 Galatia Villas，去到[雅典]。喺 [Trip.com] 訂咗2026年10月28到11月27號，30晚預付 US$1,037.91。 帶咗咩？ 擔心間房同空氣，影咗相。靠相證明唔到健康風險或者罪行。 旅遊警察點講？ 地下去3樓、5樓，再返3樓。記得對方話件事喺島上發生，啲相唔夠證明指控。冇落口供，叫我去雅典警察總部。 仲想知咩？ 邊度受理、相寄去邊、有冇傳譯。失望還失望，唔代表有勾結或者貪污。 有咩心得？ 帶齊訂單、訊息同原相，見到嘅同想問嘅分開寫。我想記住部門名，偏偏記得樓層。"
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/yue/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "三日入面，掃面登記同浴室嘅行李箱",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation. 屋苑搞人面登記，國家清單冇波蘭。傳咗幾次訊息前台話搞掂。 2026-12-16–18 Befikre 日常雜務 天氣同入住登記 室內環境 12月16號朝早呢？ [屋苑]搞[人面登記]，國家清單冇波蘭。傳咗幾次訊息前台話搞掂。 買咗咩？ 喺 Cencosud 買麵包、生果、雞肉、乳酪同咖啡等共 R$120.93，畀 R$200，找返 R$79.07。 返去呢？ [冷氣]調到24°C。開窗聞到似熟肉同香料嘅味，有啲唔舒服。冇檢測過，唔知邊度嚟。 兩日後影咗咩？ 浴室枱面嘅行李箱、毛巾同購物袋。窗景話畀人知我住邊，呢張相話畀人知我點過。 想點？ 有時聞到膠水味，又口乾頭痛，唔知點解。想有人檢查通風同喉管，等我靜靜哋飲杯咖啡。"
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/yue/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "新室友係個迷你雪櫃",
    "lang": "yue-Hant",
    "label": "希臘 · 酒店房間",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum. 迷你雪櫃頂有啲似黑椒嘅粒粒。邊個隱形大廚借咗嚟切餸呀？ 2026-10-31 Dum Laga Ke Haisha 雪櫃原理 房間保養 噪音同旅遊笑話 新室友點呀？ [迷你雪櫃]頂有啲似黑椒嘅粒粒。邊個隱形大廚借咗嚟切餸呀？ 點做？ 紙巾一抹就變咗深淺灰色嘅現代畫，希臘[咖啡]罐全程監工。啲粒粒係咩仲未知。 夜晚有咩絕招？ [製造噪音]。雪櫃空嘅，又掂唔到掣同插頭。嗡，咔。啱啱以為靜咗，又嗡。 畀幾分？ 講笑咁計，清潔7/10，抹完9/10，拼勁10/10。下次問吓可唔可以熄機或者換間靜房。"
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/yue/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "睇樓相睇唔到嘅嘢",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort. 戈亞尼亞呢幢高層住宅有泳池同露台，好啱一路旅行一路做嘢嘅人。相入面聽唔到樓上鑽牆同揼嘢聲。 2026-12 Hichki 區內服務 預訂同房間 工程噪音同生活 相睇落點？ [戈亞尼亞]呢幢[高層住宅]有泳池同露台，好啱[一路旅行一路做嘢嘅人]。相入面聽唔到樓上鑽牆同揼嘢聲。 空氣呢？ 記低有味嘅時間同風向，有時口乾頭痛。傢俬、膠水、清潔劑、喉管、隔籬煮飯同出面啲風都諗過，冇檢查唔知原因。 做嘢呢？ 每揼一下張枱都感覺到。知幾時開工就可以出去做嘢。 而家問業主咩？ 點通風、附近有冇裝修、壞嘢搵邊個、可唔可以直接搵管理處。 再有呢？ 唔舒服就離開，通知管理處檢查。持續唔舒服會睇醫生，懷疑漏氣就緊急求助。聲同味證明唔到有人存心害人。"
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/yue/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "喺機場叫完車，點解要搵傳譯？",
    "lang": "yue-Hant",
    "label": "巴西 · 福塔萊薩",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza. 2026年11月13號，由平托馬丁斯機場到住處係 R$174,93。 2026-11-23 Dhoom 福塔萊薩交通住宿 語言、報案同匯率 付款紀錄 程式顯示幾錢？ 2026年11月13號，由[平托馬丁斯機場]到住處係 [R$174,93]。 幾個鐘後呢？ 張卡多咗筆 R$317,16，我唔記得授權過。亦報咗件綠色外套可能留咗喺車。 搵過邊個？ 向福塔萊薩[民事警察]交資料。初步分類係「Não Delituosa」，約咗11月23號去旅客保護部門補口供。報案唔代表司機或者其他人犯咗罪。 點解要傳譯？ 畀人睇銀碼容易，要解釋淨係認得其中一筆，就要搵識波蘭文同葡文嘅傳譯。 搞掂未？ R$317,16 仲未清楚係咩。想知去邊補交文件、邊個對數，亦希望領事館幫手搵傳譯。"
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/yue/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "811號房同朝早6點嘅早餐",
    "lang": "yue-Hant",
    "label": "巴西 · 戈亞尼亞",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service. Vio.com 價錢好，期望戈亞尼亞嘅 Comfort Hotel 有三星級嘅舒適度。 2026-12-05–06 Shuddh Desi Romance 區內服務 酒店房間保養 窗、空氣同睡眠 點解揀呢間？ [Vio.com] 價錢好，期望[戈亞尼亞]嘅 Comfort Hotel 有三星級嘅舒適度。 811號房呢？ 地磚有黑粒，[磚罅]變色，窗同洗手盆有漬，傢俬有損耗，天花燈旁有罅。睇唔出係污漬定受潮。 隻窗呢？ 安全掣限住開大約12厘米，想再通風啲。電箱標籤同逃生圖本身唔代表有故障。 早餐有咩印象？ 朝早6點左右，侍應畀我用大電視睇 YouTube。食緊嗰陣覺得空氣有變，唔舒服，但冇根據話關間房或者任何人事。 會再住嗎？ 睇咗近照同酒店對清潔、維修同通風嘅答覆先。對住大電視食早餐就想再試。"
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/yue/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "露台外嘅花同風裏面嘅塵",
    "lang": "yue-Hant",
    "label": "希臘 · 聖托里尼",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions. 喺聖托里尼嘅 Galatia Villas 附近見到白屋、花同飛起嘅塵。企喺度有啲唔舒服。 2026-10-31 Dil To Pagal Hai 島嶼地理 風同塵嘅地圖 室內同海岸環境 見到咩？ 喺[聖托里尼]嘅 Galatia Villas 附近見到白屋、花同[飛起嘅塵]。企喺度有啲唔舒服。 啲塵邊度嚟？ 我諗過[風向]，唔知近定遠吹過嚟。睇相唔知空氣有咩，亦解釋唔到點解唔舒服。 想問職員咩？ 附近有冇清潔或者工程，其他住客有冇提過啲塵。仲未有答案。 會畀人睇相嗎？ 會，連埋10月31號篇筆記。花喺相入面，嗰朝嘅感覺喺日記入面。"
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/yue/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "褪色嘅數簿同陌生來電",
    "lang": "yue-Hant",
    "label": "虛構 · 懸疑小說",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information. 〔虛構〕來回歐洲同南美，酒店見聞寫畀讀者，預算留畀自己。有朝一筆數同手機紀錄對唔上。 2026-12-06 Ladies vs Ricky Bahl 旅人嘅數簿 訊息同故事 線索同猜想 去旅行點記數？ 來回歐洲同南美，酒店見聞寫畀讀者，[預算]留畀自己。有朝一筆數同手機紀錄對唔上。 個故事點開始？ 以為[驚慄小說]由火車撞見陌生人開始。我嘅[謎團]係一個睇咗兩次嘅訊息。陌生男人打嚟，幫我計我啲錢，催我「即刻搞」。 跟住呢？ 我話等一分鐘，劃線分兩欄。左邊寫日期、銀碼、收據號碼，右邊寫疑問。改名叫「褪色嘅數簿」。右邊先寫滿。 劃走邊個名先？ 打嚟嗰個。由左搬去右，加個問號。 讀畀邊個聽？ 老友問「長唔長？」我話「睇你想聽邊半。」我哋由左邊開始。"
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/yue/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "兩個黑太陽同搜尋優化大懵蛋",
    "lang": "yue-Hant",
    "label": "虛構 · 諷刺",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy. 〔虛構〕聖托里尼連小店都有宣傳部，搜尋器仲好有脾氣。我呢個獨眼巨人同雙黑太陽組織霸住全島最貴嘅地段，搜尋結果第一頁！ 2026-11-01 Bunty Aur Babli 神話同宣傳 搞笑語氣 故事背景 揚尼斯，你哋秘密組織做咩？ [聖托里尼]連小店都有宣傳部，[搜尋器]仲好有脾氣。我呢個[獨眼巨人]同雙黑太陽組織霸住全島最貴嘅地段，搜尋結果第一頁！ 點解要保密？ 收埋一個秘景，就有人畀五星兼寫埋點去。 黑太陽同木地圖呢？ 貴價燈罩咋。啲木係舖頭啲貨。 優化師做過咩？ 餐牌、毛巾、卡片全部寫「島上最佳體驗」。我搵午餐，第一名係浴巾。 真正心願呢？ 等人唔使睇六個鐘評語先有得放假。 去邊睇日落？ 揚尼斯細細聲講咗個地名。我一拎出記事簿，佢就合埋雙手，「放過我啦，啱啱先收埋㗎！」"
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/yue/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "茶包奇案",
    "lang": "yue-Hant",
    "label": "虛構 · 偵探小說",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions. 〔虛構〕喺希臘靜靜哋做嘢。我入水落水煲，拆開茶包，坐低就頭痛。 2026-10-30 Detective Byomkesh Bakshy! 偵探嘅書架 謎團點展開 茶同希臘 朝早有咩打算？ 喺[希臘]靜靜哋做嘢。我入水落[水煲]，拆開[茶包]，坐低就頭痛。 線索呢？ 用匙羹壓平包裝，邊位一個號碼，盒上又一個。反轉仲有第三個！原來係第二個倒轉睇。 一個鐘後呢？ 茶凍咗，三篇文講緊三樣嘢。疑犯茶包拒絕作供。 查到咩？ 我飲咗茶，頭痛，有部機印號碼。原因未明。唞吓先，仲痛就睇醫生。 第二朝呢？ 碟底又有個號碼。我擺返正隻碟。食咗早餐先。"
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/yue/journal/two-alligators-da-nang-beach-satire.html",
    "title": "峴港兩條鱷魚嘅限時優惠",
    "lang": "yue-Hant",
    "label": "虛構 · 動物故事",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness. 〔虛構〕去峴港沙灘做生意。我哋兩條鱷魚一頂黑帽一頂紅帽，卡片一拎就跌落沙度。 2026-02-27 Bunty Aur Babli 2 識講嘢嘅動物 推銷對白 越南海岸 着到咁靚去邊？ 去[峴港]沙灘做生意。我哋兩條[鱷魚]一頂黑帽一頂紅帽，卡片一拎就跌落[沙]度。 第一個客嚟呢？ 黑帽嗌「特價，難忘沙灘體驗！」紅帽點頭點得太勁，頂帽冚住對眼。 個客問咩？ 「價錢就見到，買到咩？」「難忘體驗。」「包啲咩？」「難忘嘅一頭霧水。」佢講聲唔該就走咗。 錯喺邊？ 掛住背推銷對白，唔記得諗賣咩。「要賣睇到嘅嘢。」「我咩都睇唔到。」推高帽簷，兩個一齊「啊！」 下晝賣咩？ 一紅一黑，分開標價。「畀錢有咩攞？」「帽囉。」第一單生意成咗！"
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
        b.textContent = '移走';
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
      location.replace('/yue/fiction/');
      return;
    }
    const mode = ['brazil','greece','portugal','vietnam','saved'].includes(hash) ? hash : 'all';
    const onlySaved = mode === 'saved';
    document.title = onlySaved ? '收藏咗嘅文章 | Global Travel Turist' : initialTitle;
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
    if (!results.children.length) results.textContent = '搵唔到，試吓第二個字。';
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
    catch (_) { message = '儲存唔到，只限呢一頁有效。'; }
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
