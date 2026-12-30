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
    "href": "/ja/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "歩いてわかる二つの街",
    "lang": "ja",
    "label": "旅の随筆 · 香港とゴイアニア",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil. ここに住んだら、夕方どう帰るだろう。香港なら坂を下ってフェリーに乗るかな。海から見ると山とビルの間は本当に狭い。 2026-12-28 Hum Tum 港から見る香港 ゴイアニアの街角 街の成り立ち 初めての街で考えることは？ ここに住んだら、夕方どう帰るだろう。[香港]なら坂を下ってフェリーに乗るかな。海から見ると山とビルの間は本当に狭い。 ブラジルでは？ [ゴイアニア]は[ゴイアス州]の州都。地図で同じ距離なら、長く木陰を歩ける道を選びます。 写真に残らないものは？ 港の写真ではビルが主役。でも渡りたい僕には船が主役です。木陰も撮らないけど、道を渡ってでも行きます。 फ़ेरी フェリー 페리 渡轮 渡輪"
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/ja/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "止まったエレベーターと一枚のメモ",
    "lang": "ja",
    "label": "旅の随筆 · 香港とゴイアニア",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel. エレベーターが止まり、赤いランプがついた。誰かが次の人にメモを残したんです。動いてたら廊下のことも忘れてたな。 2026-12-28 Mujhse Dosti Karoge! 記憶のありか 街の中へ 場所を書く 廊下で何が？ [エレベーター]が止まり、赤いランプがついた。誰かが次の人にメモを残したんです。動いてたら廊下のことも忘れてたな。 なぜ二つの街が浮かんだ？ [香港]でもゴイアニアでも、誰かがボタンを押して待つ前に知らせる。ほんの数秒の親切です。 家族の記憶まで？ [DNA]には海を越えて何代も家族の歴史が残る。街に残す小さな足跡といえば、僕は立ち止まって書いた人を思います。"
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/ja/journal/digital-nomad-life-goiania-brazil.html",
    "title": "ゴイアニアでR$120.93の買い物",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul. 南米を旅して、そろそろ荷物をほどきたかった。バルコニーと冷房、ミニキッチンがあり、カフェもスーパーも近い。 ゴイアス州 Sui Dhaaga – Made in India ゴイアニアでの生活 豆から一杯まで 食材と物価 セトル・ブエノを選んだ理由は？ 南米を旅して、そろそろ荷物をほどきたかった。バルコニーと冷房、[ミニキッチン]があり、カフェもスーパーも近い。 最初の買い物は？ R$120.93でコーヒー、パン、鶏肉、バナナ、オレンジ、ヨーグルト。アマゾンの果物[クプアス]のクリームは食後に。 一番長くいた売り場は？ コーヒーです。ブラジルの3 Coraçõesにペルーやコロンビアをイメージした種類もありました。 仕事場は？ [集合住宅]の朝食のテーブルがそのまま机。ネットも快適です。レシートを見ると、どれも食べ切るまで滞在する日に買うものですね。"
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/ja/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "ダナンの朝食と閉まっていた玄関",
    "lang": "ja",
    "label": "ベトナム · ダナン",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience. ダナンのCelina Hotel & ApartmentをTrip.comで2026年2月3日から10日まで予約。3日の午後2時過ぎに着きました。朝食付きのデラックスダブルで、ベッドはクイーンサイズ。 2026-02-07 Dilwale Dulhania Le Jayenge ダナンと周辺 ベトナムの食と旅 ホテルの中で どんな部屋でした？ [ダナン]のCelina Hotel & Apartmentを[Trip.com]で2026年2月3日から10日まで予約。3日の午後2時過ぎに着きました。朝食付きのデラックスダブルで、ベッドはクイーンサイズ。 朝食で覚えているものは？ 牛乳と[オレンジジュース]の容器のふたが金色の鹿。あれは忘れられません。 早めに帰る朝は？ 2月7日、正面玄関が閉まっていました。受付のそばに扇風機があり、強い風と変なにおいを感じ、頭痛がしました。原因も扇風機との関係も不明で、故意を示す証拠もありません。 何があれば助かった？ 荷物を抱えて具合も悪かったので、別の出口を示す小さな案内ですね。換気設備の状態は僕には判断できません。"
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/ja/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "リスボンのTAPラウンジで急に体調を崩して",
    "lang": "ja",
    "label": "ポルトガル · リスボン",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions. TAPラウンジでカナダの方と話していたら顔が赤くなって、気分が悪くなりました。リスボン空港で一息つくはずが。 2026-11-12 Bachna Ae Haseeno リスボンでの乗り継ぎ 空港の案内 空気と次の旅 その時は？ [TAPラウンジ]でカナダの方と話していたら顔が赤くなって、気分が悪くなりました。[リスボン空港]で一息つくはずが。 以前にも？ [ピレウス港]近くでも似たことが。原因が同じかはわかりません。 何が気になりました？ ジュースの冷却設備です。測定も検査もなく、空気中の物質や故障、故意の行為を裏付けるものはありません。 責任者に聞くなら？ 換気や冷蔵庫の記録、清掃や修理の時間ですね。次はまず医師に相談します。"
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/ja/journal/santorini-athens-taxi-price-comparison.html",
    "title": "船を降りたらタクシー代が€15から€6に",
    "lang": "ja",
    "label": "ギリシャ · サントリーニ島からピレウスへ",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote. サントリーニ島のフィラにあるGalatia Villasから港まで20–22分で€30。観光シーズンも関係するのかな。 サントリーニ島からピレウスへ Ta Ra Rum Pum フェリー乗り場へ アテネの交通 島の地理と旅費 島のタクシー代は？ [サントリーニ島]のフィラにあるGalatia Villasから港まで20–22分で€30。観光シーズンも関係するのかな。 下船してからは？ [ピレウス]の港近くの宿まで€15。しかも相乗りだと聞きました。 アプリでは？ [Uber]で同じ行き先が約€6。€9浮くのでそちらで予約しました。 次に聞くことは？ 一人分か一台分か。島の€30は別の話で、比較は€15と€6。違反かは知りませんが、差額で昼食が買えます。 फ़ेरी フェリー 페리 渡轮 渡輪 的士 出租车 计程车 計程車 택시 タクシー टैक्सी"
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/ja/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "赤い警告が出たのにドアが開いた",
    "lang": "ja",
    "label": "ブラジル · フォルタレザ",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking. フォルタレザのBeach Class by SolemarをTrip.comで2026年11月13日から16日まで3泊、US$156.60前払いしました。 2026-11-15 Fan フォルタレザ到着 入館の仕組み 受付での質問 予約はいつまで？ [フォルタレザ]のBeach Class by Solemarを[Trip.com]で2026年11月13日から16日まで3泊、US$156.60前払いしました。 前日に何が？ 15日12:15頃、[顔認証端末]に「ACESSO NÃO AUTORIZADO」。受付では当日退去の予定で、延泊かと聞かれました。 何を見せました？ 16日とあるスマホの予約画面。あと一泊です。登録用の写真を撮り直しました。 再び試すと？ また赤い警告。でもドアのランプは緑になり、開きました。更新の遅れかどうかは不明です。 今なら何を確認する？ 退去日が両方同じか、赤のままなら誰が開けてくれるかです。"
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/ja/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "22番のドアに茶色い跡",
    "lang": "ja",
    "label": "ギリシャ · サントリーニ島",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials. 白枠に黒い金具、アーチ形のガラスにオレンジがかった茶色の跡。サントリーニ島のノートには22番とまで書いてあります。 2026-11-02 Jab Tak Hai Jaan 海辺のサントリーニ島 建材と湿気 天気と建物 どこが気になった？ 白枠に黒い金具、アーチ形の[ガラス]にオレンジがかった茶色の跡。[サントリーニ島]のノートには22番とまで書いてあります。 ガラスの表面に？ 内側に白い薄膜があり、その上か下か、金具からなのかもわかりません。 さびでしょうか？ 海辺の[さび]や湿気、古い膜の変色かも。色だけで成分や健康への影響は判断できません。 なぜ覚えている？ 遠くからは真っ白な家ばかり。海辺であの白さを保つ手間を初めて考えました。"
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/ja/journal/brazil-cash-no-change-pix-travel.html",
    "title": "R$100でピザが買えない？",
    "lang": "ja",
    "label": "ブラジル · ゴイアニアとフォルタレザ",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza. 「Não temos troco」。お釣りがないんです。レアルは十分なのに、ゴイアニア空港で出したR$100札はしおりにしかならない。 2026-12-08 Daawat-e-Ishq 二つの街で買い物 現金と電子決済 カードと為替と運賃 レジで何と？ 「Não temos troco」。お釣りがないんです。[レアル]は十分なのに、[ゴイアニア空港]で出したR$100札はしおりにしかならない。 例えば？ 別の伝票は果物R$29.90、水R$14.90、任意のサービス料R$5.82でR$50.62。半分近くがお釣りです。 ビーチでも？ フォルタレザでは砂浜の屋台までカード対応。[Pix]もよく見ました。 次は？ 小額紙幣と国際カードを持ち、先に確認します。後日スーパーではR$200札でもあっさりお釣りが出ましたよ。"
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/ja/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "朝10:30、誰が部屋を開けた？",
    "lang": "ja",
    "label": "ギリシャ · アテネ近郊",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort. アテネ近郊のホテルで10:30まで寝ていました。清掃係らしい人がドアを開け、すぐ去りました。目覚めると変なにおいがして気分が悪かった。 2026-11-06 Saathiya アテネの朝 ホテルの日課 プライバシーと静けさ 覚えていることは？ [アテネ]近郊のホテルで10:30まで寝ていました。[清掃係]らしい人がドアを開け、すぐ去りました。目覚めると変なにおいがして気分が悪かった。 原因は？ 近くの清掃や工事が気になりましたが不明です。故意に何かを残した証拠はありません。 受付には？ 清掃時間、入室記録、使った製品と換気について。[ホテル]では誰がいつ入るか知っておきたいです。 次回は？ 清掃を遅らせる方法を聞き、においも報告します。あの朝はもう少し眠りたかったな。"
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/ja/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "33階の眺めを手放して引っ越した理由",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support. ゴイアニアのVoca Brava Park Viewで街を眺めるつもりが、上からドリルと金づちの音。落ち着けませんでした。 2026-12-13 Salaam Namaste 市内の引っ越し 予約と修理 新居の快適さ 眺めは？ [ゴイアニア]のVoca Brava Park Viewで街を眺めるつもりが、上からドリルと金づちの音。落ち着けませんでした。 ほかには？ 寝室と浴室が不快で接着剤のようなにおいも。便座が外れ、タイルや窓枠が傷み照明も気になりました。工事との関係は不明です。 どう移りました？ [Airbnb]が近くの宿を探して[残りの宿泊費を返金]。12月13日にTai Studio Luxuryまで歩きました。登録には少し時間がかかりました。 助かったことは？ 同じ地区に移れたこと。次は写真と連絡をまとめます。便座なら一枚で伝わりますから。"
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/ja/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "チキンとペストと残しておいたレシート",
    "lang": "ja",
    "label": "ギリシャ · サントリーニ島",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward. サントリーニ島で2026年10月30日にAB Vasilopoulosのヴルヴロ店から。メモでは当時€60以上で無料。今なら再確認します。 2026-11-01 Band Baaja Baaraat 島の食料品店 食卓の材料 食品表示と保存 ホテルに配達を？ [サントリーニ島]で2026年10月30日にAB Vasilopoulosのヴルヴロ店から。メモでは当時€60以上で無料。今なら再確認します。 夕食は？ 熱々のローストチキン、Barillaの[ペスト]2個組とRibellaのトマトとニンニクの[フムス]。鶏とペストは合います。 その後は？ おなかが痛くてくしゃみが続きました。やがて止まり、食事が原因かは検査していません。 レシートはなぜ？ 医師に日付と品物を正確に伝えられます。原因までは書いてないけど、また部屋で好きな時間に食べたいです。"
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/ja/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "朝食のあと、ホテルと銀行に一つずつ質問",
    "lang": "ja",
    "label": "ブラジル · フォルタレザ",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza. フォルタレザのBeach Class by Solemarでドアのテンキーが違って見えました。満充電にしたつもりの古い携帯は97%。 2026-11-15 Bank Chor フォルタレザの宿 通知の確認 カード履歴と入室 何が気になった？ [フォルタレザ]のBeach Class by Solemarで[ドアのテンキー]が違って見えました。満充電にしたつもりの古い携帯は97%。 誰かが入った？ そうとは言えません。電池は自然に減るし、記憶も曖昧。清掃や修理の記録を確認したいです。 銀行からの連絡は？ ポーランドの[Bank Millennium]からバンコク宛ての新しいPrestigeカードについて。僕はブラジルで、まだ有効化していませんでした。 次の確認は？ 登録や決済の有無を銀行の公式窓口に。詐欺の証拠もホテルとの関連もなく、画面の記録は非公開です。"
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/ja/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "コーヒーをいれるより難しい入館手続き",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos. Tai Studio Luxoのワンルームはテレビ付きの仕切りの両側にベッドとソファ。キッチンと大きな冷蔵庫で朝食も自由です。 2026-12-16 Rocket Singh – Salesman of the Year セトル・ブエノで働く 家でコーヒーを スーパーと玄関 部屋の魅力は？ Tai Studio Luxoの[ワンルーム]はテレビ付きの仕切りの両側にベッドとソファ。[キッチン]と大きな冷蔵庫で朝食も自由です。 入り口では？ [顔認証]の登録ができず、他の人は手続き中。共同ホストによると住民から試験中でした。宿泊者の入り方も先に知りたかった。 買い物の総額は？ R$164.75。牛乳R$8.79、Frutapヨーグルト800g R$11.49、グラノーラR$13.99、パンR$4.62、Nescaféモカチーノ170g R$27.89。ほかに鶏肉や果物も。 また泊まるなら？ まず入館方法を確認。次は赤と黒のDolce Gustoで甘いヘーゼルナッツモカを一杯。"
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/ja/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "サントリーニの予約をめぐってアテネへ",
    "lang": "ja",
    "label": "ギリシャ · サントリーニ島とアテネ",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected. サントリーニ島のGalatia Villasを早く出てアテネへ。Trip.comで2026年10月28日から11月27日まで30泊、US$1,037.91前払いでした。 2026-11-06 New York 相談窓口 アテネの道案内 島からの帰路 どんな予約？ [サントリーニ島]のGalatia Villasを早く出て[アテネ]へ。[Trip.com]で2026年10月28日から11月27日まで30泊、US$1,037.91前払いでした。 資料は？ 部屋と空気が気になり写真を撮りました。写真だけでは健康被害も犯罪も立証できません。 観光警察では？ 地上階から3階、5階、また3階へ。島の件で写真だけでは足りないと聞きました。供述は取られずアテネの警察本部を案内されました。 欲しかった情報は？ 担当窓口、写真の送り先、通訳の有無。落胆しましたが、癒着や汚職の証明にはなりません。 人に勧めることは？ 予約、メッセージ、元の写真を持ち、事実と質問を分ける。覚えたいのは階数より窓口の名前でした。"
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/ja/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "顔の登録と浴室のスーツケース、三日間の記録",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation. マンションの顔登録で国の一覧にポーランドがなく、何度か連絡すると受付から登録完了との返事が。 2026-12-16–18 Befikre 日々の用事 気候と宿泊登録 室内環境 12月16日の朝は？ [マンション]の[顔登録]で国の一覧にポーランドがなく、何度か連絡すると受付から登録完了との返事が。 買い物は？ Cencosudでパン、果物、鶏肉、ヨーグルト、コーヒーなどR$120.93。R$200でお釣りR$79.07。 帰宅すると？ [冷房]は24°C。窓を開けたら肉と香辛料のようなにおいで不快でした。測定しておらず出所はわかりません。 二日後の写真は？ 浴室の台にスーツケースとタオルと袋。窓の景色は居場所を、この写真は暮らしぶりを伝えます。 望んでいたことは？ 接着剤のようなにおい、口の渇きや頭痛もあり、原因は不明。換気と配管を調べてもらい、静かにコーヒーを飲みたかった。"
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/ja/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "新しい同居人は小さな冷蔵庫",
    "lang": "ja",
    "label": "ギリシャ · ホテルの部屋",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum. ミニ冷蔵庫です。上には黒こしょうみたいな粒。見えない料理人が調理台にしたのかな。 2026-10-31 Dum Laga Ke Haisha 冷蔵庫の仕組み 客室の手入れ 音と旅の笑い話 新しい相棒は？ [ミニ冷蔵庫]です。上には黒こしょうみたいな粒。見えない料理人が調理台にしたのかな。 どうしました？ 紙で拭くと濃淡の違う灰色の現代アートに。ギリシャ[コーヒー]の缶が見守っていました。粒の正体は謎です。 夜の特技は？ [騒音]です。中は空なのにスイッチもプラグも手が届かない。ブーン、カチッ。止まったと思ったら、ブーン。 採点は？ 冗談ですが清潔さは7/10、拭いて9/10、やる気は10/10。次は電源を切れるか静かな部屋があるか聞きます。"
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/ja/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "部屋の写真には写らないもの",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort. ゴイアニアの高層住宅のプールとバルコニーは旅しながら働く人にぴったり。上のドリルや金づちの音は写りません。 2026-12 Hichki 地域のサービス 予約と部屋 工事の音と快適さ 写真の印象は？ [ゴイアニア]の[高層住宅]のプールとバルコニーは[旅しながら働く人]にぴったり。上のドリルや金づちの音は写りません。 空気については？ においの時刻と風向きを記録。口の渇きや頭痛もありました。家具、接着剤、洗剤、配管、料理、外気のどれかは検査なしではわかりません。 仕事への影響は？ 机にまで振動が届きます。工事時間がわかれば外で働けたのに。 今なら何を聞く？ 換気、近隣の工事、修理の連絡先、管理人と直接話せるかです。 再発したら？ 体調が悪ければ離れて点検を依頼し、続けば受診します。ガス漏れを疑えば緊急通報。音やにおいは故意の証拠ではありません。"
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/ja/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "空港からの乗車で通訳が必要になった理由",
    "lang": "ja",
    "label": "ブラジル · フォルタレザ",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza. 2026年11月13日、ピント・マルチンス空港から宿までR$174,93でした。 2026-11-23 Dhoom フォルタレザの交通と宿 言葉と届け出と為替 支払い記録 アプリの料金は？ 2026年11月13日、[ピント・マルチンス空港]から宿まで[R$174,93]でした。 数時間後は？ カードに覚えのないR$317,16が別にありました。緑の上着も車に忘れたかもしれないと伝えました。 誰に相談を？ フォルタレザの[民事警察]に資料を提出。初期分類は「Não Delituosa」で、11月23日に観光客担当での追加聴取を指定されました。届け出で誰かの罪が決まるわけではありません。 通訳が必要な理由は？ 金額を見せるのは簡単。片方だけに覚えがあると説明するにはポーランド語とポルトガル語の通訳が必要でした。 解決しましたか？ R$317,16の内訳はまだ不明。追加資料の送り先と銀行との照合担当を知りたくて、領事館にも通訳探しを相談したいと思いました。"
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/ja/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "811号室と朝6時の朝食",
    "lang": "ja",
    "label": "ブラジル · ゴイアニア",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service. Vio.comの料金が魅力で、ゴイアニアのComfort Hotelに3つ星らしい快適さを期待しました。 2026-12-05–06 Shuddh Desi Romance 地域のサービス ホテルの客室管理 窓と空気と睡眠 選んだ理由は？ [Vio.com]の料金が魅力で、[ゴイアニア]のComfort Hotelに3つ星らしい快適さを期待しました。 811号室は？ タイルの黒い粒、[目地]の変色、窓や洗面台の跡、家具の傷と照明の隙間。汚れか湿気かは見ただけでは不明です。 窓は？ 安全ストッパーで約12cmまで。もっと風が欲しかったです。分電盤の表示や避難図は故障の証拠ではありません。 朝食の思い出は？ 朝6時、親切な店員さんが大画面でYouTubeを見せてくれました。途中で空気が変わった気がして不快でしたが、人や部屋と結び付ける根拠はありません。 また泊まる？ 最近の写真と清掃、修理、換気への回答を見てから。大画面の前の朝食はまたぜひ。"
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/ja/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "バルコニーの花と風に舞うほこり",
    "lang": "ja",
    "label": "ギリシャ · サントリーニ島",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions. サントリーニ島のGalatia Villas近くで白い建物と花、そして舞うほこり。そこに立っていて気分が悪くなりました。 2026-10-31 Dil To Pagal Hai 島の地理 風とほこりの地図 室内と海岸の環境 何が見えました？ [サントリーニ島]のGalatia Villas近くで白い建物と花、そして[舞うほこり]。そこに立っていて気分が悪くなりました。 どこから？ [風向き]を考えましたが近くか遠くか不明。写真で空気の成分や不調の原因まではわかりません。 宿に聞くなら？ 清掃や工事はあったか、ほかのお客さんも気付いたか。答えはまだありません。 写真を見せますか？ ええ、10月31日のメモと一緒に。花は写真に、あの朝の感覚は日記に残っています。"
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/ja/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "色あせた帳簿と見知らぬ声",
    "lang": "ja",
    "label": "フィクション · サスペンス",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information. 〔フィクション〕欧州と南米を行き来し、ホテルの話は読者に、予算は自分に。ある朝、携帯の支払額と数字が合わなかった。 2026-12-06 Ladies vs Ricky Bahl 旅人の帳簿 メッセージと物語 手がかりと推測 旅の記録は？ 欧州と南米を行き来し、ホテルの話は読者に、[予算]は自分に。ある朝、携帯の支払額と数字が合わなかった。 物語の始まりは？ [スリラー]なら列車で他人と会うはず。僕の[謎]は二度読んだメッセージと電話だ。知らない男が僕の金の話をし、「今すぐだ」と言った。 それで？ 一分もらい、ノートに線を引いた。左は日付と金額と領収書番号、右は疑問。「色あせた帳簿」と名付けた。右だけ埋まった。 最初に消した名前は？ 電話の男。左から右へ移して、疑問符を付けた。 誰に読みました？ 旧友が「長いのか」と聞いた。「どっちの半分かによるよ」。左から始めた。"
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/ja/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "二つの黒い太陽とSEOの大ばか者",
    "lang": "ja",
    "label": "フィクション · 風刺",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy. 〔フィクション〕サントリーニ島では小店も宣伝上手。検索エンジンは気まぐれだ。一つ目のキュクロプスの私が率いる双黒太陽が押さえたのは島一番の一等地、検索結果の1ページ目さ！ 2026-11-01 Bunty Aur Babli 神話と宣伝 笑いを生む語り 物語の舞台 ヤニス、秘密結社の仕事は？ [サントリーニ島]では小店も宣伝上手。[検索エンジン]は気まぐれだ。一つ目の[キュクロプス]の私が率いる双黒太陽が押さえたのは島一番の一等地、検索結果の1ページ目さ！ なぜ秘密に？ 一つ隠すたびに誰かが星五つと道順を書いちゃうんだ。 黒い太陽と木の地図は？ 高いランプシェードだよ。地図のほうは店の商品。 SEO担当は何を？ メニューもタオルも名刺も「島一番の体験」にした。昼飯を検索したら一位はバスタオルだ。 本当の願いは？ 六時間も口コミを読まずに休暇を楽しんでほしい。 夕日はどこで？ ヤニスがそっと耳打ち。手帳を出すと彼は両手を合わせた。「頼むよ、隠したばかりだ！」"
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/ja/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "ティーバッグ事件簿",
    "lang": "ja",
    "label": "フィクション · 推理小説",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions. 〔フィクション〕ギリシャで静かに仕事をしようとケトルに水を入れてティーバッグを開けた。座ると頭が痛くなった。 2026-10-30 Detective Byomkesh Bakshy! 探偵の本棚 謎の展開 お茶とギリシャ 朝の予定は？ [ギリシャ]で静かに仕事をしようと[ケトル]に水を入れて[ティーバッグ]を開けた。座ると頭が痛くなった。 手がかりは？ スプーンで伸ばした袋に数字が一つ、箱にもう一つ。逆さにして三つ目を発見。二つ目の逆さまだった。 一時間後は？ お茶は冷め、三つの記事は別々の話。容疑者のティーバッグは黙秘した。 わかったことは？ お茶を飲んだ。頭が痛い。機械が数字を印刷する。原因は不明。休んで、続けば医師に聞くことにした。 翌朝は？ 朝食の皿の裏に数字。皿を戻した。まずは朝ごはんだ。"
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/ja/journal/two-alligators-da-nang-beach-satire.html",
    "title": "ダナンのワニ二匹、本日限りの大特価",
    "lang": "ja",
    "label": "フィクション · 動物の物語",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness. 〔フィクション〕ダナンの浜で商売さ。僕らワニ二匹、黒と赤の帽子で決めたのに、名刺は出すたび砂の中。 2026-02-27 Bunty Aur Babli 2 話す動物 売り口上 ベトナムの海岸 おしゃれしてどこへ？ [ダナン]の浜で商売さ。僕ら[ワニ]二匹、黒と赤の帽子で決めたのに、名刺は出すたび[砂]の中。 最初の客には？ 黒帽が「特別価格の忘れられないビーチ体験！」。赤帽はうなずき過ぎて目まで帽子に隠れた。 お客の質問は？ 「値段は見えるけど何が付くの？」「忘れられない体験」「中身は？」「忘れられない混乱」。お礼を言って帰った。 何を忘れた？ 売り口上に夢中で商品を決め忘れた。「見える物にしよう」「何も見えないよ」。帽子を上げた瞬間、二匹で「あっ！」 午後は？ 赤と黒、値札は別々。「お金を払ったら何がもらえる？」「帽子です」。初売り成立！"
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
      const label = active ? '保存を解除' : '保存';
      b.title = label;
      b.setAttribute('aria-label', label);
    });
    all('.saved').forEach(a => {
      a.hidden = false;
      a.textContent = saved.size ? '保存済み (' + saved.size + ')' : '保存済み';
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
        b.textContent = '削除';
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
      location.replace('/ja/fiction/');
      return;
    }
    const mode = ['brazil','greece','portugal','vietnam','saved'].includes(hash) ? hash : 'all';
    const onlySaved = mode === 'saved';
    document.title = onlySaved ? '保存した記事 | Global Travel Turist' : initialTitle;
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
    if (!results.children.length) results.textContent = '別の言葉で検索してみてください。';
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
    let message = saved.has(id) ? '保存しました' : '保存を解除しました';
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch (_) { message = '保存できないため、このページだけで有効です。'; }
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
