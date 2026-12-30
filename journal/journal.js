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
    "href": "/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "दो शहरों में पैदल चलने का फ़र्क",
    "lang": "hi",
    "label": "सफ़र के पन्ने · हॉन्ग कॉन्ग और गोइआनिया",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil. हॉन्ग कॉन्ग में फ़ेरी और गोइआनिया में पेड़ों की छाँव रोज़ का रास्ता कैसे बदल देती हैं? 28 दिसंबर 2026 Hum Tum पैदल सफ़र शहर की सड़कें शहर और लेखन किसी नए शहर को समझना हो तो आप कहाँ से शुरू करेंगे? मैं सोचता हूँ, अगर यहाँ रहता तो शाम को घर कैसे लौटता? [हॉन्ग कॉन्ग] में शायद ढलान वाली किसी गली से उतरकर फ़ेरी पकड़ता। पानी से देखिए तो पता चलता है कि पहाड़ियों और ऊँची इमारतों के बीच कितनी कम जगह है। और ब्राज़ील में? [गोइआनिया] में मेरी नज़र पेड़ों पर जाती है। ये [गोइआस] राज्य की राजधानी है। यहाँ चौड़ी सड़कों पर दो रास्ते नक्शे में बराबर दिख सकते हैं। पैदल चलना हो तो मैं वही चुनूँगा जिस पर दूर तक छाँव मिले। ऐसी कौन सी चीज़ है जो तस्वीर में छूट जाती है? बंदरगाह की तस्वीर में पहले आसमान छूती इमारतें दिखती हैं। जब ख़ुद दूसरी तरफ़ जाना हो तो उसी तस्वीर में सबसे दिलचस्प चीज़ फ़ेरी बन जाती है। गोइआनिया में भी शायद मैं छाँव की तस्वीर न खींचूँ, मगर उसके लिए सड़क ज़रूर पार करूँगा। फ़ेरी フェリー 페리 渡轮 渡輪"
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "बंद लिफ़्ट के पास रखा एक छोटा सा नोट",
    "lang": "hi",
    "label": "सफ़र के पन्ने · हॉन्ग कॉन्ग और गोइआनिया",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel. एक गलियारा, लाल बत्ती और अगली सवारी के लिए लिखा संदेश। किसी शहर की याद में इतनी छोटी सी बात क्यों रह जाती है? 28 दिसंबर 2026 Mujhse Dosti Karoge! यादें और परिवार इमारत और रास्ते शहर और साहित्य उस गलियारे में क्या हुआ था? [लिफ़्ट] रुक गई। लाल बत्ती जली और किसी ने अगले आने वाले के लिए एक पर्ची छोड़ दी। अगर लिफ़्ट चल रही होती तो वह गलियारा किसे याद रहता? दो इतने दूर के शहरों का ख़याल एक साथ कैसे आया? [हॉन्ग कॉन्ग] हो या गोइआनिया, ऐसी पर्ची का काम कुछ पल का होता है। कोई बटन दबाकर इंतज़ार करने लगे, उससे पहले ही उसे बता देना कि लिफ़्ट बंद है। फिर बात पीढ़ियों की यादों तक कैसे पहुँची? मैं सोच रहा था कि हम अपने पीछे क्या छोड़ जाते हैं। [डीएनए] में एक परिवार की कहानी कई पीढ़ियों और महाद्वीपों तक चल सकती है। पर किसी जगह पर इंसान की छोटी सी छाप की बात हो तो मुझे वही अनजान शख़्स याद आता है जिसने रुककर पर्ची लिखी थी।"
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/journal/digital-nomad-life-goiania-brazil.html",
    "title": "गोइआनिया में R$120.93 में क्या मिला?",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul. ब्राज़ील की कॉफ़ी, ताज़ी ब्रेड और कुपुआसू की क्रीम के साथ सेतोर बुएनो में काम और खाने की एक नई दिनचर्या बनी। गोइआस, ब्राज़ील Sui Dhaaga – Made in India गोइआनिया में रहना कॉफ़ी और फल खरीदारी और क़ीमतें सेतोर बुएनो में रुकने की वजह क्या थी? दक्षिण अमेरिका में घूमते हुए अब मन था कि बैग खोलूँ और कुछ दिन एक जगह से काम करूँ। फ़्लैट में बालकनी, एसी और [छोटी सी रसोई] थी। पास में कैफ़े और सुपरमार्केट भी थे। पहली बार बाज़ार गए तो क्या खरीदा? उस दिन R$120.93 खर्च हुए। कॉफ़ी, ताज़ी ब्रेड, चिकन, केले, संतरे, दही और [कुपुआसू] की क्रीम लाया। अमेज़न के इस फल की क्रीम ने खाने के बाद मिठाई का काम किया। सबसे ज़्यादा वक़्त किस चीज़ को देखते हुए बीता? नए देश में मुझे सुपरमार्केट घूमना अच्छा लगता है। यहाँ कॉफ़ी में ख़ास दिलचस्पी थी। ब्राज़ील के 3 Corações ब्रांड में पेरू और कोलंबिया से प्रेरित किस्में भी दिखीं। काम के लिए घर में क्या ज़रूरी था? इस [रिहायशी परिसर] में सुबह जहाँ नाश्ता करता था, थोड़ी देर बाद वहीं मेरा दफ़्तर होता था। अच्छे इंटरनेट के साथ ये सुविधा भी काम आई कि बीच में निकलकर ब्रेड ला सकता था। रसीद देखता हूँ तो सोचता हूँ, ये सब वही चीज़ें हैं जो तब खरीदता हूँ जब इन्हें ख़त्म करने तक रुकने वाला हूँ।"
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "सेलीना होटल में नाश्ते की याद और बंद दरवाज़ा",
    "lang": "hi",
    "label": "वियतनाम · दा नांग",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience. दा नांग के Celina Hotel & Apartment में चेक-इन से लेकर तय तारीख़ से पहले निकलने की सुबह तक क्या हुआ? 7 फ़रवरी 2026 Dilwale Dulhania Le Jayenge दा नांग और आसपास खाना और भाषा होटल और सफ़ाई कमरा कैसा था? [दा नांग] के Celina Hotel & Apartment में मैंने [Trip.com] से 3 से 10 फ़रवरी 2026 तक डीलक्स डबल रूम लिया था। 3 तारीख़ को दोपहर 2 बजे के बाद पहुँचा। कमरे में उम्मीद के मुताबिक क्वीन साइज़ बेड था। नाश्ता भी बुकिंग में शामिल था। नाश्ते की कौन सी बात याद है? दूध और [संतरे के रस] के डिस्पेंसर पर सुनहरे हिरन के आकार के ढक्कन थे। नाश्ते की इतनी चीज़ों में से आज भी सबसे साफ़ वही याद हैं। जल्दी चेक-आउट करने गए तो क्या हुआ? 7 फ़रवरी को नीचे आया तो मुख्य दरवाज़ा बंद मिला। रिसेप्शन पर लिफ़्ट और गलियारे के पास एक पंखा था। तेज़ हवा लगी, एक अजीब सी गंध आई और सिर दुखने लगा। गंध कहाँ से आई, पंखे से उसका कोई संबंध था या नहीं, मुझे नहीं मालूम। किसी ने जानबूझकर ऐसा किया, इसका भी कोई सबूत नहीं है। उस वक़्त किस चीज़ से मदद मिलती? सामान लेकर खड़ा था और तबीयत ठीक नहीं लग रही थी। दरवाज़े पर एक छोटा सा बोर्ड भी काफ़ी होता कि बाहर जाने का दूसरा रास्ता किधर है। काश लॉबी में हवा की आवाजाही भी बेहतर होती। इमारत की तकनीकी हालत पर मैं कोई राय नहीं दे सकता।"
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "लिस्बन के TAP लाउंज में अचानक क्या हुआ?",
    "lang": "hi",
    "label": "पुर्तगाल · लिस्बन",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions. लिस्बन एयरपोर्ट पर थोड़ी देर आराम करने की उम्मीद थी। अचानक तबीयत बिगड़ी तो किन सवालों के जवाब तलाशे? 12 नवंबर 2026 Bachna Ae Haseeno लिस्बन में ठहराव हवाई यात्रा हवा और आगे का रास्ता आप क्या कर रहे थे जब तबीयत बदली? [TAP लाउंज] में कनाडा के एक यात्री से बात कर रहा था। मैंने महसूस किया कि मेरा चेहरा लाल हो गया था और मैं ठीक महसूस नहीं कर रहा था। [लिस्बन एयरपोर्ट] पर दो उड़ानों के बीच बस थोड़ी शांति चाहता था। क्या पहले भी ऐसा हुआ था? एथेंस के पास [पिराएस बंदरगाह] के क़रीब भी कुछ ऐसा लगा था। वह बात याद आई तो चिंता हुई। लक्षण मिलते-जुलते थे, पर दोनों की वजह एक थी या नहीं, मैं नहीं जानता। लाउंज में आपकी नज़र किस पर गई? जूस रखने की जगह के पास ठंडा रखने वाले उपकरण थे। सोचने लगा कि नीचे वाले हिस्से में मुझे कुछ अलग लगा था क्या। याद से भी कुछ तय नहीं कर पाया। कोई माप या जाँच नहीं हुई जिससे हवा में किसी पदार्थ, मशीन में ख़राबी या जानबूझकर की गई हरकत की पुष्टि हो। मैनेजर से क्या पूछते? उस दिन की मेंटेनेंस डायरी में कुछ दर्ज है क्या? किसी ने हवा की आवाजाही या फ़्रिज के बारे में शिकायत की थी? उस समय सफ़ाई या मरम्मत चल रही थी? दोबारा ऐसा लगा तो पहले डॉक्टर की सलाह लूँगा।"
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/journal/santorini-athens-taxi-price-comparison.html",
    "title": "फ़ेरी से उतरते ही टैक्सी का किराया €15 से €6 कैसे हुआ?",
    "lang": "hi",
    "label": "यूनान · सैंटोरिनी से पिराएस",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote. सैंटोरिनी में बंदरगाह तक €30 लगे। पिराएस में उसी मंज़िल के लिए ड्राइवर और ऐप के किराए में €9 का अंतर था। सैंटोरिनी से पिराएस Ta Ra Rum Pum फ़ेरी की यात्रा एथेंस में आना-जाना द्वीप और किराए द्वीप पर टैक्सी के कितने पैसे लगे? [सैंटोरिनी] के फ़िरा में गालातिया विलाज़ से फ़ेरी पकड़ने निकला था। बंदरगाह पहुँचने में करीब 20–22 मिनट लगे और किराया €30 था। महँगा लगा। मन में आया कि द्वीप पर गाड़ी चलाने का खर्च और पर्यटन का मौसम किराए पर कितना असर डालते होंगे। फ़ेरी से उतरे तो क्या हुआ? [पिराएस] में मुझे बंदरगाह के पास अपने ठिकाने तक जाना था। एक ड्राइवर ने €15 माँगे। फिर पता चला कि एक और यात्री भी उसी गाड़ी में जाएगा। इस बार मेरे पास दाम देखने का वक़्त था। फ़ोन पर क्या दिखा? मैंने [Uber] में अपने ठिकाने का पता डाला। करीब €6। वही रास्ता और €9 का फ़र्क। मैंने ऐप से गाड़ी बुक कर ली। अगली बार ड्राइवर से क्या पूछेंगे? पहले पूछूँगा कि किराया पूरी गाड़ी का है या सिर्फ़ मेरी सीट का। द्वीप वाली €30 की सवारी अलग थी। असली तुलना तो पिराएस में €15 और €6 के बीच थी। पहला किराया नियमों के ख़िलाफ़ था या नहीं, मुझे नहीं पता। बची रकम से दोपहर का खाना ज़रूर आ सकता था। फ़ेरी フェリー 페리 渡轮 渡輪 的士 出租车 计程车 計程車 택시 タクシー टैक्सी"
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "स्क्रीन पर लाल चेतावनी, फिर भी दरवाज़ा खुल गया",
    "lang": "hi",
    "label": "ब्राज़ील · फ़ोर्टालेज़ा",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking. फ़ोर्टालेज़ा में बुकिंग और बिल्डिंग के रिकॉर्ड में चेक-आउट की अलग तारीख़ें कैसे सामने आईं? 15 नवंबर 2026 Fan फ़ोर्टालेज़ा में आगमन दरवाज़े की तकनीक रजिस्ट्रेशन और भाषा बुकिंग कब तक थी? [फ़ोर्टालेज़ा] में Beach Class by Solemar के लिए मैंने [Trip.com] पर 13 से 16 नवंबर 2026 की तीन रातों के US$156.60 पहले ही चुका दिए थे। फिर एक दिन पहले क्या हुआ? 15 नवंबर को दोपहर करीब 12:15 बजे [चेहरा पहचानने वाली मशीन] पर लाल अक्षरों में आया “ACESSO NÃO AUTORIZADO”, यानी प्रवेश की अनुमति नहीं है। रिसेप्शन के रिकॉर्ड में मुझे उसी दिन जाना था। उन्होंने पूछा कि क्या मैंने बुकिंग बढ़ाई है। आपने कौन सा रिकॉर्ड दिखाया? फ़ोन पर बुकिंग खोली। उसमें 16 नवंबर साफ़ लिखा था। एक रात बाक़ी थी। रिसेप्शन पर पुष्टि देखकर रजिस्ट्रेशन के लिए मेरी एक और तस्वीर ली गई। दूसरी बार दरवाज़े पर क्या हुआ? वही लाल चेतावनी। फिर दरवाज़े की बत्ती हरी हुई और वह खुल गया। रिकॉर्ड अपडेट होने में देर लगी थी या कुछ और हुआ, मुझे नहीं मालूम। अब चेक-इन पर क्या पूछेंगे? बुकिंग और दरवाज़े के सिस्टम में जाने की तारीख़ एक ही है न? और अगर बत्ती लाल ही रहे तो मुझे अंदर कौन आने देगा?"
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "दरवाज़ा नंबर 22 पर भूरे निशान कैसे पड़े?",
    "lang": "hi",
    "label": "यूनान · सैंटोरिनी",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials. सैंटोरिनी में एक दरवाज़े की काँच की पट्टी पर नारंगी और भूरे धब्बे दिखे। उन्हें देखकर क्या समझ आया और क्या अब भी अनजान है? 2 नवंबर 2026 Jab Tak Hai Jaan समुद्र किनारे सैंटोरिनी काँच और नमी मौसम और इमारतें इस दरवाज़े ने आपका ध्यान क्यों खींचा? सफ़ेद चौखट थी, काली धातु की नक्काशी और मेहराबदार [काँच की पट्टी]। उस पर कुछ जगह भूरे निशान लगभग नारंगी दिख रहे थे। [सैंटोरिनी] की डायरी में मैंने दरवाज़े का नंबर तक लिखा है। 22। निशान काँच पर ही थे? कमरे की तरफ़ एक पतली सफ़ेद परत जैसी दिखी। मैं तय नहीं कर पाया कि निशान उसके ऊपर थे, नीचे थे या धातु से आए थे। क्या वह ज़ंग हो सकता था? समुद्र किनारे धातु पर [ज़ंग] लग सकता है। नमी या चिपकी हुई पुरानी फ़िल्म का रंग बदलना भी मुमकिन है। सिर्फ़ रंग देखकर न तो पदार्थ का पता चलता है, न किसी स्वास्थ्य जोखिम का। दरवाज़ा कैसे बना है, यह जानने वाला कोई व्यक्ति उसे पास से देखे तो बेहतर बता पाएगा। इस छोटी सी बात में आपकी दिलचस्पी क्यों है? दूर से द्वीप की सफ़ेद इमारतें कितनी सादी लगती हैं। उस दिन सोचा कि समुद्र के इतने पास इन्हें ऐसा बनाए रखने में कितनी मेहनत लगती होगी।"
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/journal/brazil-cash-no-change-pix-travel.html",
    "title": "R$100 का नोट था, फिर भी पिज़्ज़ा क्यों नहीं मिला?",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया और फ़ोर्टालेज़ा",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza. गोइआनिया एयरपोर्ट पर छुट्टे नहीं मिले। फ़ोर्टालेज़ा के समुद्र तट पर छोटे दुकानदार भी कार्ड ले रहे थे। 8 दिसंबर 2026 Daawat-e-Ishq ब्राज़ील में खरीदारी नकद और डिजिटल भुगतान मुद्रा और किराए कैशियर ने क्या कहा? “Não temos troco.” हमारे पास छुट्टे नहीं हैं। बटुए में काफ़ी [ब्राज़ीली रेआल] थे। [गोइआनिया एयरपोर्ट] पर पिज़्ज़ा लेने के लिए R$100 का नोट बढ़ाया तो लगा इसका सबसे अच्छा इस्तेमाल किताब में पन्ना याद रखने के लिए ही होगा। इतने छुट्टे की ज़रूरत क्यों पड़ती थी? मेरी डायरी में एक और बिल है। फ़्रूट सलाद R$29.90, पानी R$14.90 और सुझाया गया सर्विस चार्ज R$5.82। कुल R$50.62। सौ का नोट दें तो लगभग आधे पैसे वापस चाहिए। समुद्र तट पर भी ऐसा हुआ? फ़ोर्टालेज़ा में रेत पर नाश्ता बेचने वालों के पास भी कार्ड मशीन थी। मुझे लगा था कि कम से कम यहाँ नकद ही काम आएगा। ब्राज़ील में [Pix] भी बहुत दिखा। एक विदेशी यात्री के तौर पर मुझे देखना था कि इनमें से मैं क्या इस्तेमाल कर सकता हूँ। अब बटुए में क्या रखेंगे? छोटे नोट और एक अंतरराष्ट्रीय कार्ड। ऑर्डर से पहले ही छुट्टे का पूछ लूँगा और भुगतान से पहले बिल देखूँगा। मज़े की बात ये है कि बाद में गोइआनिया के सुपरमार्केट में R$200 के नोट के छुट्टे आराम से मिल गए। पिज़्ज़ा वाले नोट से दोगुना!"
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "सुबह 10:30 बजे होटल के कमरे का दरवाज़ा किसने खोला?",
    "lang": "hi",
    "label": "यूनान · एथेंस के पास",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort. एथेंस के पास एक सुबह नींद खुली तो कमरे में निजता और सफ़ाई के समय को लेकर कुछ सवाल उठे। 6 नवंबर 2026 Saathiya एथेंस में एक सुबह होटल और सफ़ाई कमरा और निजता उस सुबह आपको क्या याद है? [एथेंस] के पास होटल में था। सुबह 10:30 बजे भी सो रहा था। मेरी समझ में [हाउसकीपिंग] से किसी ने कमरे का दरवाज़ा खोला और थोड़ी देर बाद चला गया। जागा तो अजीब सी गंध आई और तबीयत ठीक नहीं लगी। क्या गंध की वजह समझ आई? नहीं। मैं जानना चाहता था कि आसपास सफ़ाई या मरम्मत चल रही थी क्या। गंध किस चीज़ की थी, नहीं पता। कोई जानबूझकर कमरे में कुछ छोड़ गया, इसका भी कोई सबूत नहीं मिला। रिसेप्शन से क्या जानना चाहते थे? मेरे कमरे की सफ़ाई का समय क्या था? क्या कोई अंदर आया था? आसपास क्या इस्तेमाल हो रहा था? हवा की आवाजाही के बारे में कोई शिकायत थी क्या? मेरे लिए अच्छे [होटल में ठहरने] का एक हिस्सा ये जानना भी है कि कर्मचारी कब अंदर आ सकते हैं। अगली बार क्या अलग करेंगे? चेक-इन के समय पूछूँगा कि सफ़ाई बाद में कैसे करवा सकता हूँ या एक दिन कैसे टाल सकता हूँ। गंध की बात फिर भी दर्ज करवाऊँगा। उस सुबह तो बस थोड़ी और नींद चाहिए थी।"
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "33वीं मंज़िल का नज़ारा छोड़कर पास के फ़्लैट में क्यों गया?",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support. गोइआनिया में शोर और मरम्मत की दिक़्क़तों के बीच Airbnb ने दूसरा फ़्लैट ढूँढ़ने और बची रातों के पैसे लौटाने में मदद की। 13 दिसंबर 2026 Salaam Namaste गोइआनिया में ठहरना बुकिंग और देखभाल कमरे में आराम 33वीं मंज़िल से नज़ारा कैसा था? [गोइआनिया] के Voca Brava Park View में लगा था कि ऊपर से शहर देखते हुए चैन से बैठूँगा। मगर ऊपर से आती ड्रिल और हथौड़े की आवाज़ के बीच आराम करना मुश्किल था। और क्या परेशानी थी? बेडरूम और बाथरूम में असहज महसूस हुआ। गोंद जैसी गंध भी आई। टॉयलेट सीट उखड़ी हुई थी, टाइलों और खिड़की की सील के पास टूट-फूट थी और एक लाइट की हालत को लेकर चिंता हुई। गंध का कामकाज से कोई संबंध था या नहीं, मैं नहीं जानता। जगह कैसे बदली? मैंने [Airbnb] को पूरी बात बताई और वहाँ से निकलने का इंतज़ाम किया। मेरे रिकॉर्ड के मुताबिक उन्होंने पास में दूसरी जगह ढूँढ़ने में मदद की और [बची रातों के पैसे लौटाए]। 13 दिसंबर को पैदल ही पास के Tai Studio Luxury में चला गया। नई बिल्डिंग में नाम दर्ज कराने में थोड़ा वक़्त लगा। किस बात से सबसे ज़्यादा मदद मिली? उसी मोहल्ले में दूसरा घर मिल गया। अगली बार फ़ोटो और संदेश एक जगह रखूँगा। किसी को ये समझाने की जगह कि कमरा अच्छा क्यों नहीं लग रहा, ढीली सीट की तस्वीर दिखाना आसान है।"
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "होटल के कमरे में चिकन, पेस्टो और एक सँभाली हुई रसीद",
    "lang": "hi",
    "label": "यूनान · सैंटोरिनी",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward. सैंटोरिनी में सुपरमार्केट से खाना मँगाने का अनुभव और उस रात की रसीद से मिली जानकारी। 1 नवंबर 2026 Band Baaja Baaraat द्वीप पर खरीदारी मेरी थाली में क्या था भोजन और भंडारण होटल तक सामान कैसे मँगाया? [सैंटोरिनी] में कभी-कभी कमरे में ही खाना खाने का मन होता था। रसीद के मुताबिक 30 अक्टूबर 2026 को सामान AB Vasilopoulos की वूरवूलो शाखा से आया। उस समय मैंने मुफ़्त डिलीवरी के लिए कम से कम €60 का ऑर्डर लिखा था। आज मँगाता तो फिर पूछता। खाने में क्या था? गर्म रोस्ट चिकन, Barilla [पेस्टो] का दो पैक वाला सेट और Ribella का टमाटर और लहसुन वाला [हुम्मुस]। चिकन और पेस्टो साथ में बहुत अच्छे लगे। फिर क्या हुआ? थोड़ी देर बाद पेट में तकलीफ़ हुई और बार-बार छींकें आने लगीं। लगा कहीं बीमार तो नहीं हो रहा। इंटरनेट पर भी देखा। कुछ देर बाद छींकें रुक गईं। खाना खाने के बाद ऐसा हुआ, लेकिन कोई जाँच नहीं हुई जिससे खाने को इसकी वजह कहा जा सके। रसीद सँभालकर रखने का क्या फ़ायदा हुआ? ज़रूरत पड़ती तो डॉक्टर को तारीख़ और खरीदी हुई चीज़ें ठीक से बता सकता था। तकलीफ़ क्यों हुई, वो रसीद नहीं बता सकती। कमरे में अपने वक़्त पर खाना खाने के लिए मैं फिर भी सामान मँगाना चाहूँगा।"
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "नाश्ते के बाद दो सवाल, एक होटल से और एक बैंक से",
    "lang": "hi",
    "label": "ब्राज़ील · फ़ोर्टालेज़ा",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza. कमरे का कीपैड कुछ अलग लगा और पोलैंड के बैंक से संदेश आया। दोनों बातों को अलग-अलग कैसे जाँचा जा सकता था? 15 नवंबर 2026 Bank Chor फ़ोर्टालेज़ा में रहना संदेश की जाँच कार्ड और कमरा नाश्ते से लौटे तो क्या दिखा? [फ़ोर्टालेज़ा] के Beach Class by Solemar में [दरवाज़े का डिजिटल कीपैड] देखकर मैं रुक गया। क्या सुबह निकलते वक़्त भी ये ऐसा ही था? अंदर पुराने फ़ोन की बैटरी 97% थी। मुझे लगा था कि पिछली रात पूरा चार्ज किया था। क्या इससे पता चला कि कोई अंदर आया था? नहीं। बैटरी अपने आप भी कम हो सकती है और कीपैड के बारे में मुझे सिर्फ़ अपनी याद पर भरोसा था। होटल से पूछना चाहता था कि उस समय सफ़ाई या मरम्मत के लिए कोई आया था क्या। क्या इसका कोई रिकॉर्ड है? बैंक का संदेश किस बारे में था? पोलैंड के [Bank Millennium] से नए Prestige कार्ड के बारे में सूचना आई। कार्ड बैंकॉक भेजा गया था। मैं ब्राज़ील में था और मैंने उसे चालू नहीं किया था। आप क्या जाँचना चाहते थे? बैंक के आधिकारिक संपर्क के ज़रिए पता करना चाहता था कि कार्ड चालू हुआ, कोई भुगतान हुआ या कोई रजिस्ट्रेशन हुआ। सिर्फ़ सूचना आने से धोखाधड़ी साबित नहीं होती। होटल की बात से इसका संबंध दिखाने वाला कुछ नहीं मिला। बुकिंग और बैंक के स्क्रीनशॉट मैं निजी ही रखूँगा।"
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "सेतोर बुएनो में कॉफ़ी बनाना आसान था, अंदर आना मुश्किल",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos. सेतोर बुएनो के स्टूडियो में चेहरा दर्ज कराने की उलझन, R$164.75 की खरीदारी और हेज़लनट कॉफ़ी। 16 दिसंबर 2026 Rocket Singh – Salesman of the Year सेतोर बुएनो में रहना कॉफ़ी बनाना खरीदारी और पहचान स्टूडियो में सबसे अच्छी चीज़ क्या लगी? Tai Studio Luxo के [स्टूडियो] में लकड़ी के पार्टिशन पर टीवी था। एक ओर बिस्तर, दूसरी ओर सोफ़ा। [छोटी रसोई] और बड़े फ़्रिज की वजह से नाश्ता अपने मन के समय पर कर सकता था। पहले कॉफ़ी, फिर थोड़ा काम, फिर भूख लगे तो खाना। दरवाज़े पर क्या अड़चन थी? यहाँ [चेहरा पहचानकर] दरवाज़ा खुलता था। गार्ड ने पूछा कि मेरा चेहरा दर्ज क्यों नहीं है। रिसेप्शन ने कहा सिस्टम उपलब्ध नहीं है, जबकि दूसरों का रजिस्ट्रेशन हो रहा था। सह-मेज़बान ने जल्दी समझा दिया कि नया सिस्टम पहले स्थायी निवासियों के साथ जाँचा जा रहा है। काश मेहमानों के लिए तब तक का रास्ता भी पहले ही बता देते। पहली खरीदारी में कितना खर्च आया? कुल R$164.75। चिकन, मोर्ताडेला, मार्जरीन, केले, संतरे और मेवे लिए। दूध R$8.79, 800 ग्राम Frutap दही R$11.49, ग्रेनोला R$13.99 और ताज़ी फ़्रेंच ब्रेड R$4.62 की थी। 170 ग्राम Nescafé Mochaccino का डिब्बा R$27.89 का था। फिर से वहाँ रुकें तो सबसे पहले क्या करेंगे? पहले पूछूँगा कि अंदर कैसे आना है। फिर वही हेज़लनट मोचाचीनो बनाऊँगा। लाल और काली Dolce Gusto मशीन से निकली उस मीठी कॉफ़ी के साथ दोपहर अच्छी कटती थी। पास में बेकरी और कैफ़े भी थे।"
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "सैंटोरिनी की बुकिंग की शिकायत लेकर एथेंस क्यों गया?",
    "lang": "hi",
    "label": "यूनान · सैंटोरिनी और एथेंस",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected. 30 रातों की बुकिंग बीच में छोड़ने के बाद एथेंस के पर्यटन पुलिस कार्यालय में सही जगह तलाशने का अनुभव। 6 नवंबर 2026 New York शिकायत किसे दें एथेंस में रास्ते सैंटोरिनी से वापसी किस बुकिंग की बात थी? [सैंटोरिनी] के फ़िरा में गालातिया विलाज़ का एक स्टैंडर्ड कमरा लिया था। वहाँ से जल्दी निकला और [एथेंस] पहुँचा तो सवाल था कि कमरे की हालत की बात कहाँ रखूँ। [Trip.com] पर 28 अक्टूबर से 27 नवंबर 2026 तक 30 रातों के US$1,037.91 पहले ही चुका दिए थे। क्या दस्तावेज़ थे? कमरे और वहाँ की हवा को लेकर चिंता थी। जो दिखा उसकी तस्वीरें लीं। उनसे अपने आप कोई स्वास्थ्य जोखिम या अपराध साबित नहीं होता। पर्यटन पुलिस के कार्यालय में क्या हुआ? पानेपिस्तिमियो के पास शिकायत और खोए सामान के बोर्ड दिखे। मुझे भूतल से तीसरी मंज़िल, फिर पाँचवीं और फिर तीसरी पर भेजा गया। मेरी याद में अधिकारी ने कहा कि मामला सैंटोरिनी का है और तस्वीरें आरोपों की पुष्टि के लिए काफ़ी नहीं हैं। वहाँ बयान दर्ज नहीं हुआ। उन्होंने एथेंस के मुख्य पुलिसालय जाने को कहा। किस बात की कमी लगी? तीन जवाब लिखकर मिल जाते तो मदद होती। कौन सा दफ़्तर ये शिकायत लेगा? तस्वीरें कहाँ भेजूँ? अनुवाद की सुविधा है क्या? मैं निराश था, पर इस अनुभव से होटल या पुलिस की मिलीभगत या भ्रष्टाचार साबित नहीं होता। किसी और यात्री को क्या बताएँगे? बुकिंग, संदेश और मूल तस्वीरें साथ रखिए। क्या देखा और क्या अब भी सवाल है, अलग-अलग लिखिए। शुरू में ही पूछिए कि मामला बुकिंग का है, मरम्मत का है या पुलिस का। मुझे आज भी मंज़िलें याद हैं। जानना तो सही दफ़्तर का नाम था।"
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "तीन दिन, एक फ़ेस स्कैन और बाथरूम में सूटकेस",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation. गोइआनिया में नाम दर्ज कराने और राशन खरीदने से शुरू हुए तीन दिनों की सबसे अनोखी तस्वीर बाथरूम में क्यों ली गई? 16–18 दिसंबर 2026 Befikre खरीदारी हवा और रजिस्ट्रेशन कमरे की हवा 16 दिसंबर की शुरुआत कैसे हुई? [रिहायशी परिसर] में [चेहरे का रजिस्ट्रेशन] अटक गया। देशों की सूची में पोलैंड था ही नहीं। कुछ संदेशों के बाद रिसेप्शन ने बताया कि स्कैन हो गया है। फिर क्या खरीदा? Cencosud सुपरमार्केट में ब्रेड, फल, चिकन, दही, कॉफ़ी और कुपुआसू के R$120.93 लगे। R$200 का नोट दिया। मैंने छुट्टे भी लिखे थे, R$79.07। वापस आकर क्या महसूस हुआ? [एसी] 24°C पर था। बालकनी की खिड़की खोली तो पके मांस और मसालों जैसी गंध आई। बेचैनी हुई। पहले एक और ऊँची बिल्डिंग में भी ऐसा लगा था। मेरे पास कोई माप या जाँच रिपोर्ट नहीं थी जिससे इसका स्रोत पता चले। दो दिन बाद कौन सी तस्वीर ली? बाथरूम के काउंटर पर सूटकेस रखे थे। आसपास तौलिए, शॉपिंग बैग और मेरा सामान था। खिड़की से नज़ारे की तस्वीर बता देती कि मैं कहाँ था। ये तस्वीर बताती है कि वहाँ कैसे रह रहा था। आप क्या चाहते थे? कुछ जगह गोंद जैसी गंध भी आई थी। मुँह सूखता था और सिर दुखता था। वजह पता नहीं चली। चाहता था कि कोई हवा की आवाजाही और पाइपों की जाँच करे। अकेले दूसरी भाषा में ये सब समझाते हुए थक गया था। बस चैन से कॉफ़ी पीते हुए शाम बिताना चाहता था।"
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "मेरा नया रूममेट एक मिनी फ़्रिज था",
    "lang": "hi",
    "label": "यूनान · होटल के कमरे",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum. यूनान के होटल में पहले सफ़ाई पर अनबन हुई और फिर सोने के समय पर। एक ज़िद्दी मिनी फ़्रिज की मज़ाकिया समीक्षा। 31 अक्टूबर 2026 Dum Laga Ke Haisha फ़्रिज कैसे चलता है कमरे की देखभाल शोर, नींद और हास्य होटल बदला तो नया साथी कैसा मिला? एक [मिनी फ़्रिज] मिला। पहली अनबन उसकी ऊपरी सतह को लेकर हुई। काली मिर्च जैसे कण बिखरे थे। जाने किस अदृश्य रसोइए ने इसे अपना किचन काउंटर समझ लिया था। तो आपने क्या किया? टिशू लेकर सफ़ाई की। हल्के से गहरे स्लेटी रंग तक, आधुनिक कला की एक छोटी सी प्रदर्शनी बन गई। पास में रखे ग्रीक [कॉफ़ी] के डिब्बे ने पूरी कार्रवाई की निगरानी की। कण क्या थे, आज भी नहीं जानता। रात को किसने जगाया? सफ़ाई होते ही फ़्रिज ने अपना दूसरा हुनर दिखाया। [शोर] मचाना। अंदर खाना भी नहीं था, पर कोई आसान स्विच या पहुँच में प्लग नहीं दिखा। पहले घूँ-घूँ, फिर खट। फिर ठीक इतनी ख़ामोशी कि मैं सोचूँ, “चलो, बंद हो गया।” और फिर से घूँ-घूँ। कितने नंबर देंगे? सफ़ाई पहले 7/10, मेरे काम के बाद 9/10। फ़्रिज के जोश के लिए पूरे 10/10। ये मेरी मज़ाकिया रेटिंग है। अगली बार रिसेप्शन से पूछूँगा कि इसे बंद कर सकते हैं या कोई शांत कमरा है। अब बस ऐसा फ़्रिज चाहिए जिसे रात को सोने की आदत हो।"
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "फ़्लैट की तस्वीरों में क्या नहीं दिखा?",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort. गोइआनिया के ऊँचे फ़्लैटों में काम करते हुए ड्रिल की आवाज़ और अनजानी गंध ने बुकिंग से पहले पूछे जाने वाले सवाल बदल दिए। दिसंबर 2026 Hichki स्थानीय सेवाएँ बुकिंग और कमरा शोर और आराम तस्वीरें देखकर क्या लगा था? [गोइआनिया] में कई फ़्लैटों में रहा। एक [रिहायशी इमारत] में ऊँची मंज़िल से शानदार नज़ारा था। पूल और बालकनी देखकर लगा कि मेरे जैसे [घूमते हुए काम करने वाले] के लिए बढ़िया जगह है। तस्वीर में ऊपर की ड्रिल और हथौड़े की आवाज़ कहाँ सुनाई देती है? हवा के बारे में आपने क्या लिखा? गंध कब आई और उस समय हवा का रुख बदला था क्या, ये लिखने लगा। कभी मुँह सूखा, कभी सिर दुखा। क्या वजह कमरे में थी, मैं नहीं जानता। फ़र्नीचर, गोंद, सफ़ाई के सामान, पाइप, पड़ोस की रसोई और बालकनी की हवा के बारे में सवाल थे। बिना जाँच किसी एक को वजह नहीं कह सकता। काम पर क्या असर पड़ा? जब घर ही दफ़्तर हो तो हथौड़े की हर चोट आपकी मेज़ तक पहुँचती है। काम के घंटे पहले से मालूम होते तो उस समय कहीं और बैठ सकता था। अब मेज़बान से क्या पूछेंगे? हवा आने-जाने का इंतज़ाम कैसा है? आसपास मरम्मत चल रही है? कुछ टूट जाए तो किसे बताऊँ? क्या मैं सीधे बिल्डिंग मैनेजर से बात कर सकता हूँ? पूल की तस्वीर तो फ़ौरन मिल जाती है। इन सवालों के जवाब ढूँढ़ने पड़ते हैं। और गंध दोबारा आए तो? तबीयत बिगड़े तो मैं उस जगह से निकलूँगा, प्रबंधन को बताऊँगा और जाँच माँगूँगा। परेशानी बनी रहे तो डॉक्टर से मिलूँगा और गैस रिसने का संदेह हो तो आपात सहायता लूँगा। शोर और गंध से किसी के जानबूझकर नुकसान पहुँचाने की बात साबित नहीं होती।"
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "एयरपोर्ट की सवारी के बाद दुभाषिए की ज़रूरत क्यों पड़ी?",
    "lang": "hi",
    "label": "ब्राज़ील · फ़ोर्टालेज़ा",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza. पोलिश में लिखी डायरी से फ़ोर्टालेज़ा की सवारी, कार्ड पर दूसरी रकम और पुर्तगाली में बात समझाने की मुश्किल का हिंदी रूपांतरण। 23 नवंबर 2026 Dhoom सवारी और शहर भाषा और मुद्रा भुगतान का रिकॉर्ड ऐप में कितना किराया दिखा था? 13 नवंबर 2026 को फ़ोर्टालेज़ा पहुँचा। [पिंटो मार्टिंस एयरपोर्ट] से अपने ठिकाने तक की सवारी बुक की। ऐप में [R$174,93] दिखे। कुछ घंटे बाद क्या देखा? कार्ड पर R$317,16 की एक और रकम दिखी। मुझे ऐसी किसी अदायगी की अनुमति देना याद नहीं था। मैंने ये भी बताया कि शायद मेरी हरी जैकेट गाड़ी में रह गई है। आपने किससे संपर्क किया? मैंने काग़ज़ात जुटाए और फ़ोर्टालेज़ा की [सिविल पुलिस] को जानकारी दी। मेरे दस्तावेज़ों पर शुरुआती श्रेणी “Não Delituosa” दर्ज थी। पर्यटकों की सुरक्षा वाली इकाई में आगे के बयान के लिए 23 नवंबर की तारीख़ दी गई थी। शिकायत दर्ज कराने से ड्राइवर या किसी और का अपराध साबित नहीं होता। दुभाषिए की ज़रूरत कहाँ पड़ी? स्क्रीन पर दो रकम दिखाना आसान था। पुर्तगाली में ये समझाना मुश्किल था कि कौन सा भुगतान पहचानता हूँ और दूसरे पर सवाल क्यों है। मुझे पोलिश और पुर्तगाली दोनों जानने वाला दुभाषिया चाहिए था। क्या जवाब मिला? मेरे नोट्स में अभी भी सवाल है कि R$317,16 किस बात के थे। मैं जानना चाहता था कि और काग़ज़ात कहाँ भेजूँ और सवारी का ब्योरा बैंक के रिकॉर्ड से कौन मिलाएगा। दुभाषिया ढूँढ़ने में वाणिज्य दूतावास की मदद काम आती। अब रसीदें, सवारी की पुष्टि और भुगतान का ब्योरा साथ रखूँगा।"
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "कमरा 811 और सुबह छह बजे का नाश्ता",
    "lang": "hi",
    "label": "ब्राज़ील · गोइआनिया",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service. गोइआनिया के होटल कम्फर्ट में एक तरफ़ कमरे की हालत पर सवाल थे और दूसरी तरफ़ नाश्ते पर मिले वेटर की एक अच्छी याद। 5–6 दिसंबर 2026 Shuddh Desi Romance गोइआनिया की सेवाएँ होटल का रखरखाव खिड़की और हवा यह होटल क्यों चुना? [Vio.com] पर अच्छी दर मिली थी। [गोइआनिया] के होटल कम्फर्ट में तीन सितारा होटल जैसी सहूलियत की उम्मीद थी। कमरा 811 कैसा दिखा? सफ़ेद और हल्की भूरी टाइलों पर काले कण थे। [टाइलों के जोड़ों] और दीवार के पास रंग बदला हुआ था। खिड़की की लकड़ी और सिंक के पास निशान, फ़र्नीचर पर टूट-फूट और छत की लाइट के पास खाली जगह दिखी। काले निशान मैल थे या नमी का असर, सिर्फ़ देखकर कहना मुश्किल है। खिड़की खुलती थी? करीब 12 सेमी तक, फिर सुरक्षा के लिए लगा स्टॉपर रोक देता था। काश थोड़ी और हवा आ पाती। बिजली के पैनल पर लेबल और बाहर निकलने का नक्शा भी था। ये अपने आप किसी ख़राबी का संकेत नहीं हैं। तकनीकी जाँच किसी जानकार को ही करनी चाहिए। नाश्ते की बात क्यों याद रही? सुबह करीब 6 बजे नीचे गया। वेटर ने बड़े टीवी पर मुझे YouTube देखने दिया। वहाँ गिने-चुने लोग थे। खाते वक़्त हवा में कुछ बदलाव लगा और बेचैनी हुई। वजह नहीं जानता। इसे कमरे या किसी व्यक्ति से जोड़ने का आधार नहीं था। फिर बुक करेंगे? पहले हाल के मेहमानों की तस्वीरें देखूँगा। सफ़ाई, मरम्मत और हवा की आवाजाही पर होटल का जवाब जानना चाहूँगा। जो चीज़ फिर से ज़रूर चाहूँगा वो है बड़े टीवी के सामने नाश्ता।"
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "बालकनी से दिखते फूल और हवा में धूल",
    "lang": "hi",
    "label": "यूनान · सैंटोरिनी",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions. गालातिया विलाज़ के पास एक तेज़ हवा वाली सुबह की तस्वीरों में क्या दिखता है और क्या सिर्फ़ डायरी में दर्ज है? 31 अक्टूबर 2026 Dil To Pagal Hai द्वीप की जानकारी धूल और हवा कमरा और तट बालकनी से क्या दिख रहा था? [सैंटोरिनी] में गालातिया विलाज़ के पास से सफ़ेद इमारतें और फूल दिख रहे थे। उस सुबह [हवा में धूल] भी दिखी। वहाँ खड़े हुए तबीयत ठीक नहीं लग रही थी। क्या पता चला कि धूल कहाँ से आई? मैं [हवा के रुख] के बारे में सोचता रहा। धूल पास से उठ रही थी या कहीं दूर से आई थी? तस्वीर में बता सकता हूँ कि मैं कहाँ देख रहा था। उससे ये नहीं पता चलता कि हवा में क्या था या मुझे तकलीफ़ क्यों हुई। वहाँ के कर्मचारियों से क्या पूछते? उस सुबह आसपास सफ़ाई, निर्माण या मरम्मत का काम था क्या? किसी और मेहमान ने धूल का ज़िक्र किया था? मेरे पास इन सवालों के पक्के जवाब नहीं हैं। तस्वीर किसी को दिखाएँगे? ज़रूर। बस उसके साथ 31 अक्टूबर का मेरा नोट भी पढ़िएगा। तस्वीर में फूल साफ़ दिखते हैं। उस बालकनी में खड़े होकर कैसा लगा, वो बात डायरी में है।"
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "फीकी बही और एक अनजान फ़ोन",
    "lang": "hi",
    "label": "कल्पना · रहस्य कथा",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information. एक काल्पनिक यात्री के खाते में एक रकम मेल नहीं खाती। फिर एक अजनबी फ़ोन करके उसे उसी का हिसाब समझाने लगता है। 6 दिसंबर 2026 Ladies vs Ricky Bahl यात्री का हिसाब कहानी की बुनावट सुराग और अनुमान आप अपनी यात्राओं का हिसाब कैसे रखते थे? यूरोप और दक्षिण अमेरिका के बीच घूमते हुए दो ब्योरे रखता था। होटल की बातें पाठकों के लिए थीं। [बजट] सिर्फ़ मेरे लिए। एक सुबह एक भुगतान का हिसाब फ़ोन में दर्ज रकम से मेल नहीं खाया। आपको कब लगा कि कहानी शुरू हो गई है? मैं सोचता था कि [रोमांचक कहानी] किसी ट्रेन में अजनबी से मिलने पर शुरू होती है। मेरा [रहस्य] तो एक ऐसे संदेश से शुरू हुआ जिसे दो बार पढ़ना पड़ा। फिर फ़ोन आया। कोई अनजान आदमी पूरे यक़ीन से मेरे अपने पैसों का हिसाब मुझे समझा रहा था। बोला, “अभी करना होगा।” फिर आपने क्या किया? मैंने एक मिनट माँगा। कॉपी खोली और पन्ने के बीच लकीर खींच दी। बाईं ओर तारीख़ें, रकम और रसीद नंबर लिखे। दाईं ओर सवाल। नाम रखा “फीकी बही”। दायाँ हिस्सा भर गया था, बाईं तरफ़ अभी काफ़ी जगह थी। पहली बार किसी का नाम कब काटा? जब फ़ोन करने वाले का नाम दोबारा पढ़ा। उसे बाईं तरफ़ से काटकर दाईं तरफ़ लिखा और आगे सवालिया निशान लगा दिया। आपने किसे पढ़कर सुनाया? पुराने दोस्त को फ़ोन किया। उसने पूछा, “कितना लंबा है?” मैंने दोनों खाने देखे। “इस पर निर्भर है कि कौन सा आधा सुनना है।” हमने बाईं ओर से शुरुआत की।"
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "दो काले सूरज और एसईओ का महाबेवकूफ़",
    "lang": "hi",
    "label": "कल्पना · व्यंग्य",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy. सैंटोरिनी के एक काल्पनिक साइक्लॉप्स से बातचीत। खोज में सबसे ऊपर आने की होड़ में एक तौलिया सबको कैसे पछाड़ गया? 1 नवंबर 2026 Bunty Aur Babli मिथक और प्रचार व्यंग्य की शैली कहानी की जगह यानिस, आपके गुप्त संगठन का काम क्या है? मेरे [सैंटोरिनी] में हर छोटी दुकान का अपना प्रचार विभाग है। [सर्च इंजन] का भी अपना मिज़ाज है। मैं एक आँख वाला [साइक्लॉप्स] हूँ। हमारे संगठन डबल ब्लैक सन का क़ब्ज़ा द्वीप की सबसे महँगी ज़मीन पर है। खोज के नतीजों का पहला पन्ना! इतनी गोपनीयता किसलिए? आपको अंदाज़ा है हमारे पास कितनी छिपी हुई जगहें बची हैं? हम एक छिपाते हैं, कोई पाँच सितारे देकर वहाँ पहुँचने का रास्ता लिख देता है। और वो काला सूरज? ये लकड़ी के गुप्त नक्शे? महँगा लैंपशेड है। प्रचार में “काला सूरज” बेहतर लगता है। और वे नक्शे नहीं, दुकान का सामान हैं। एसईओ के उस महाबेवकूफ़ ने क्या किया? उसने हर चीज़ पर “सैंटोरिनी का सबसे अच्छा अनुभव” लिख दिया। रेस्तराँ के मेन्यू पर, होटल के तौलियों पर, मेरे कार्ड पर भी। मैं दोपहर के खाने की जगह ढूँढ़ रहा था। इंटरनेट के हिसाब से सबसे अच्छा अनुभव बाथरूम का तौलिया है। आपका असली मक़सद क्या है? लोग छह घंटे तक समीक्षाएँ पढ़े बिना अपनी छुट्टी मना सकें। जाते-जाते बता दीजिए, सूर्यास्त कहाँ से देखते हैं? यानिस झुककर कान में जगह का नाम बताते हैं। मैं नोटबुक निकालता हूँ। वो हाथ जोड़ लेते हैं। “रहम कीजिए। अभी-अभी तो छिपाया था!”"
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "टी बैग का रहस्य",
    "lang": "hi",
    "label": "कल्पना · जासूसी कहानी",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions. यूनान के एक काल्पनिक होटल में चाय के रैपर पर छपे दो नंबरों ने एक यात्री को एक सुबह के लिए जासूस बना दिया। 30 अक्टूबर 2026 Detective Byomkesh Bakshy! जासूसी साहित्य रहस्य की बुनावट चाय और यूनान होटल में उस सुबह क्या योजना थी? [यूनान] में एक दिन चैन से काम करना चाहता था। [केतली] में पानी भरा, [टी बैग] खोला और कुर्सी पर बैठ गया। फिर सिर में दर्द शुरू हो गया। पहला सुराग कहाँ मिला? खाली रैपर को चम्मच से सीधा किया। किनारे पर एक नंबर छपा था। दूसरा डिब्बे पर। डिब्बा उलटा तो तीसरा भी मिला। बाद में समझ आया कि दूसरा ही उलटा दिख रहा था। एक घंटे की तहक़ीक़ात का नतीजा? चाय ठंडी थी। स्क्रीन पर कई पन्ने खुले थे। मेरी पूरी कहानी तभी सही बैठती जब तीन अलग-अलग लेख एक ही चीज़ की बात कर रहे होते। ऐसा था नहीं। मुख्य संदिग्ध टी बैग ने बयान देने से इनकार कर दिया। असल में क्या मालूम था? मैंने चाय पी थी। सिर दुख रहा था। कहीं कोई मशीन रैपर पर नंबर छापती थी। दर्द की वजह अब भी पता नहीं थी। मैंने पन्ने बंद किए और थोड़ा आराम किया। सोचा, दर्द रहा तो डॉक्टर से पूछूँगा। अगली सुबह जाँच आगे बढ़ी? नाश्ते की प्लेट के नीचे एक नंबर दिखा। मैंने प्लेट सीधी रख दी। पहले नाश्ता।"
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/journal/two-alligators-da-nang-beach-satire.html",
    "title": "दा नांग के दो मगरमच्छ और उनकी शानदार पेशकश",
    "lang": "hi",
    "label": "कल्पना · पशु कथा",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness. समुद्र तट पर दो काल्पनिक मगरमच्छ कारोबार करने निकले। ग्राहक के एक सवाल ने उनकी पूरी दुकान बदल दी। 27 फ़रवरी 2026 Bunty Aur Babli 2 बोलने वाले जानवर प्रचार और व्यंग्य वियतनाम का तट सुबह आप दोनों इतने सज-धजकर कहाँ निकले थे? [दा नांग] के तट पर कारोबार करने। हम दो [मगरमच्छ], एक काली टोपी में, एक लाल में। दोनों के पास विज़िटिंग कार्ड भी थे। दिक़्क़त ये थी कि कार्ड निकालते ही [रेत] में गिर जाता था। पहला ग्राहक आया तो क्या कहा? काली टोपी ने पुकारा, “ख़ास पेशकश! समुद्र तट का ऐसा अनुभव जो कभी न भूलें!” लाल टोपी ने इतनी ज़ोर से सिर हिलाया कि टोपी आँखों पर आ गई। ग्राहक ने क्या पूछा? “दाम तो बोर्ड पर हैं, पर मिलेगा क्या?” हमने कहा, “एक यादगार अनुभव।” उसने पूछा, “उसमें शामिल क्या है?” मुँह से निकला, “यादगार उलझन।” वो शुक्रिया कहकर चला गया। आपसे ग़लती कहाँ हुई? पूरी सुबह बेचने का भाषण रटते रहे। बेचना क्या है, ये तय करना भूल गए। काली टोपी ने कहा, “कुछ ऐसा चाहिए जो लोगों को दिखे।” लाल टोपी बोली, “मुझे तो कुछ भी नहीं दिख रहा।” उसकी आँखों से टोपी हटाई। हम दोनों एक साथ बोले, “अरे!” दोपहर में फिर क्या बेचा? टोपियाँ। एक लाल, एक काली। दोनों के दाम अलग-अलग लिखे। पहले ग्राहक ने पूछा, “मेरे पैसे के बदले क्या मिलेगा?” हमने कहा, “टोपी।” और पहली बिक्री हो गई।"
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
      const label = active ? 'सूची से हटाएँ' : 'सहेजें';
      b.title = label;
      b.setAttribute('aria-label', label);
    });
    all('.saved').forEach(a => {
      a.hidden = false;
      a.textContent = saved.size ? 'सहेजे हुए (' + saved.size + ')' : 'सहेजे हुए';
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
        b.textContent = 'हटाएँ';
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
      location.replace('/fiction/');
      return;
    }
    const mode = ['brazil','greece','portugal','vietnam','saved'].includes(hash) ? hash : 'all';
    const onlySaved = mode === 'saved';
    document.title = onlySaved ? 'सहेजे हुए पन्ने | Global Travel Turist' : initialTitle;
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
    if (!results.children.length) results.textContent = 'कुछ नहीं मिला। कोई और शब्द आज़माएँ।';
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
    let message = saved.has(id) ? 'पन्ना सहेजा गया' : 'सूची से हटा दिया गया';
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch (_) { message = 'डिवाइस पर जगह उपलब्ध नहीं है। बदलाव सिर्फ़ इस पन्ने तक रहेगा।'; }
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
