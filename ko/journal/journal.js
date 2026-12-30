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
    "href": "/ko/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "걸어 보니 달랐던 두 도시",
    "lang": "ko",
    "label": "여행 수필 · 홍콩과 고이아니아",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil. 여기 살면 저녁에 어떻게 집에 갈까 싶어요. 홍콩에선 비탈길을 내려가 페리를 타겠죠. 바다에서 보면 산과 빌딩 사이가 참 좁아요. 2026-12-28 Hum Tum 항구에서 본 홍콩 고이아니아 거리 도시의 형성 낯선 도시에서 뭘 먼저 떠올리세요? 여기 살면 저녁에 어떻게 집에 갈까 싶어요. [홍콩]에선 비탈길을 내려가 페리를 타겠죠. 바다에서 보면 산과 빌딩 사이가 참 좁아요. 브라질에선요? [고이아니아]는 [고이아스주]의 주도예요. 거리가 같으면 나무 그늘이 더 긴 길로 가요. 사진에 안 담기는 건요? 항구 사진에선 빌딩이 먼저 보여도 건너갈 사람 눈엔 배가 들어오죠. 그늘도 사진엔 안 담아도 길을 건너서라도 찾아가요. फ़ेरी フェリー 페리 渡轮 渡輪"
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/ko/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "멈춘 엘리베이터 옆 쪽지 한 장",
    "lang": "ko",
    "label": "여행 수필 · 홍콩과 고이아니아",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel. 엘리베이터가 멈추고 빨간불이 켜졌어요. 누가 다음 사람에게 쪽지를 남겼죠. 멀쩡했다면 그 복도를 기억할까요? 2026-12-28 Mujhse Dosti Karoge! 기억의 자리 도시 속으로 장소에 관한 글쓰기 복도에서 무슨 일이 있었나요? [엘리베이터]가 멈추고 빨간불이 켜졌어요. 누가 다음 사람에게 쪽지를 남겼죠. 멀쩡했다면 그 복도를 기억할까요? 왜 두 도시가 떠올랐나요? [홍콩]이든 고이아니아든 버튼 누르고 헛되이 기다리기 전에 알려 주는 짧은 배려니까요. 가족의 기억과도 이어지나요? [DNA]에는 대륙과 세대를 건너온 가족사가 남죠. 한 사람이 도시에 남긴 흔적이라면 잠시 멈춰 글을 쓴 그분이 생각나요."
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/ko/journal/digital-nomad-life-goiania-brazil.html",
    "title": "고이아니아에서 R$120.93로 장보기",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul. 남미를 돌다 짐을 풀고 한곳에서 일하고 싶었어요. 발코니와 에어컨, 간이 주방이 있고 카페와 마트도 가까웠죠. 고이아스주 Sui Dhaaga – Made in India 고이아니아 생활 원두에서 한 잔까지 식료품과 물가 왜 세토르 부에누였어요? 남미를 돌다 짐을 풀고 한곳에서 일하고 싶었어요. 발코니와 에어컨, [간이 주방]이 있고 카페와 마트도 가까웠죠. 뭘 샀나요? R$120.93에 커피, 빵, 닭고기, 바나나, 오렌지, 요구르트를 샀어요. 아마존 과일 [쿠푸아수] 크림은 후식이었죠. 어느 코너에서 오래 있었나요? 커피요. 브라질 브랜드 3 Corações에 페루와 콜롬비아에서 영감을 받은 제품도 있더라고요. 일은 어디서 했어요? [아파트] 식탁이 곧 책상이었어요. 인터넷도 좋고요. 영수증을 보니 다 먹을 때까지 머물 생각이 있어야 살 만한 것들이네요."
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/ko/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "다낭의 아침 식사와 잠긴 출입문",
    "lang": "ko",
    "label": "베트남 · 다낭",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience. 다낭 Celina Hotel & Apartment를 Trip.com에서 2026년 2월 3~10일로 예약했어요. 3일 오후 2시 넘어 도착했죠. 조식 포함 디럭스 더블에 퀸 침대였어요. 2026-02-07 Dilwale Dulhania Le Jayenge 다낭과 근교 베트남 음식과 여행 호텔 안에서 어떤 방이었나요? [다낭] Celina Hotel & Apartment를 [Trip.com]에서 2026년 2월 3~10일로 예약했어요. 3일 오후 2시 넘어 도착했죠. 조식 포함 디럭스 더블에 퀸 침대였어요. 조식에서 기억에 남은 건요? 우유와 [오렌지 주스] 통 뚜껑에 달린 금빛 사슴이요. 일찍 나가던 아침은요? 2월 7일 정문이 닫혀 있었어요. 프런트 근처에 선풍기가 있었고 센 바람과 이상한 냄새를 느끼고 머리가 아팠죠. 원인이나 선풍기와의 관계는 모르고 고의였다는 증거도 없어요. 뭐가 필요했나요? 짐도 있고 몸도 안 좋으니 다른 출구를 알려 줄 표지 하나요. 환기 설비 상태는 제가 판단할 수 없어요."
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/ko/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "리스본 TAP 라운지에서 갑자기 아팠던 날",
    "lang": "ko",
    "label": "포르투갈 · 리스본",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions. TAP 라운지에서 캐나다 여행자와 얘기하다 얼굴이 붉어지고 속이 안 좋아졌어요. 리스본 공항에서 좀 쉬려던 참이었죠. 2026-11-12 Bachna Ae Haseeno 리스본 환승 공항 이용 안내 공기와 다음 여정 그때 뭘 하셨나요? [TAP 라운지]에서 캐나다 여행자와 얘기하다 얼굴이 붉어지고 속이 안 좋아졌어요. [리스본 공항]에서 좀 쉬려던 참이었죠. 전에도요? [피레우스항] 근처에서도 비슷했지만 원인이 같은지는 몰라요. 뭐가 눈에 띄었나요? 주스 옆 냉장 장치요. 측정이나 검사도 없었고 공기 중 물질이나 고장, 고의적인 행동을 확인한 바도 없어요. 관리자에게 묻는다면요? 환기와 냉장고 점검 기록, 청소와 수리 시간이요. 다음엔 먼저 진료를 받을래요."
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/ko/journal/santorini-athens-taxi-price-comparison.html",
    "title": "배에서 내리니 택시비가 €15에서 €6로",
    "lang": "ko",
    "label": "그리스 · 산토리니에서 피레우스까지",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote. 산토리니 피라의 Galatia Villas에서 항구까지 20–22분에 €30였어요. 관광철 영향도 있을까 싶었죠. 산토리니에서 피레우스까지 Ta Ra Rum Pum 페리 타러 가는 길 아테네 교통 섬의 지리와 여행 경비 섬에서는 얼마였죠? [산토리니] 피라의 Galatia Villas에서 항구까지 20–22분에 €30였어요. 관광철 영향도 있을까 싶었죠. 내려서는요? [피레우스] 항구 근처 숙소까지 €15라더니 다른 손님도 탄대요. 앱은요? [Uber]에서 같은 목적지가 약 €6였어요. €9 아끼려고 앱으로 불렀죠. 다음엔 뭘 물어볼까요? 한 명 값인지 차 한 대 값인지요. 섬의 €30는 별개고 비교는 €15와 €6죠. 위반인지는 몰라도 점심값은 벌었네요. फ़ेरी フェリー 페리 渡轮 渡輪 的士 出租车 计程车 計程車 택시 タクシー टैक्सी"
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/ko/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "빨간 경고가 떴는데 문이 열렸다",
    "lang": "ko",
    "label": "브라질 · 포르탈레자",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking. 포르탈레자 Beach Class by Solemar를 Trip.com에서 2026년 11월 13~16일 3박에 US$156.60 선결제했어요. 2026-11-15 Fan 포르탈레자 도착 출입 시스템 프런트에 물어볼 것 예약은 언제까지였나요? [포르탈레자] Beach Class by Solemar를 [Trip.com]에서 2026년 11월 13~16일 3박에 US$156.60 선결제했어요. 하루 전 무슨 일이 있었죠? 15일 12:15쯤 [얼굴 인식기]에 ‘ACESSO NÃO AUTORIZADO’가 떴어요. 프런트엔 당일 퇴실이라 연장했냐고 물었죠. 뭘 보여 줬어요? 16일이 적힌 휴대폰 예약 화면이요. 하루 남아서 사진을 다시 찍었죠. 다시 해 보니요? 경고는 똑같았는데 문에 초록불이 켜지고 열렸어요. 갱신이 늦었는지는 몰라요. 이젠 뭘 확인해요? 퇴실일이 두 곳에 같게 적혔는지, 계속 빨간불이면 누가 열어 주는지요."
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/ko/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "22번 문에 남은 갈색 자국",
    "lang": "ko",
    "label": "그리스 · 산토리니",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials. 흰 틀과 검은 쇠장식, 아치형 유리에 주황빛 갈색 자국이 있었어요. 산토리니 일기에 22번이라고 적었죠. 2026-11-02 Jab Tak Hai Jaan 산토리니 해안 자재와 습기 날씨와 건물 뭐가 눈에 띄었나요? 흰 틀과 검은 쇠장식, 아치형 [유리]에 주황빛 갈색 자국이 있었어요. [산토리니] 일기에 22번이라고 적었죠. 유리 표면에요? 안에 얇은 흰 막이 보여서 그 위인지 아래인지 금속에서 묻었는지 몰라요. 녹일까요? 해안의 [녹]이나 습기, 낡은 필름 변색일 수 있죠. 색만으로 성분이나 건강 영향을 알 수는 없어요. 왜 기억에 남나요? 멀리선 새하얗기만 한 집을 바닷가에서 관리하는 수고를 처음 생각했어요."
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/ko/journal/brazil-cash-no-change-pix-travel.html",
    "title": "R$100로 피자를 못 산다고요?",
    "lang": "ko",
    "label": "브라질 · 고이아니아와 포르탈레자",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza. “Não temos troco.” 거스름돈이 없대요. 헤알은 충분했는데 고이아니아 공항에서 R$100 지폐는 책갈피 신세였죠. 2026-12-08 Daawat-e-Ishq 두 도시에서 장보기 현금과 전자 결제 카드와 환율, 운임 계산대에서 뭐래요? “Não temos troco.” 거스름돈이 없대요. [헤알]은 충분했는데 [고이아니아 공항]에서 R$100 지폐는 책갈피 신세였죠. 예를 들면요? 다른 영수증에 과일 샐러드 R$29.90, 물 R$14.90, 권장 봉사료 R$5.82로 합계 R$50.62였어요. 거의 반을 돌려줘야죠. 해변에서도요? 포르탈레자에선 모래사장 노점에도 카드 단말기가 있었어요. [Pix]도 흔했죠. 다음엔요? 잔돈과 해외 결제 카드를 챙기고 미리 물어보려고요. 나중에 마트에선 R$200도 잘 바꿔 줬어요."
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/ko/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "아침 10:30에 누가 문을 열었을까?",
    "lang": "ko",
    "label": "그리스 · 아테네 근교",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort. 아테네 근교 호텔에서 10:30에도 자고 있었어요. 객실 청소 직원 같은 분이 문을 열고 곧 나갔죠. 깨니 이상한 냄새가 나고 몸이 안 좋았어요. 2026-11-06 Saathiya 아테네의 아침 호텔 일과 사생활과 조용한 방 뭐가 기억나세요? [아테네] 근교 호텔에서 10:30에도 자고 있었어요. [객실 청소] 직원 같은 분이 문을 열고 곧 나갔죠. 깨니 이상한 냄새가 나고 몸이 안 좋았어요. 원인은요? 청소나 보수 중이었는지 궁금했지만 원인은 몰라요. 누가 일부러 뭘 두고 갔다는 증거도 없어요. 프런트에 묻고 싶은 건요? 청소 시간과 출입 기록, 사용 제품과 환기요. [호텔]에서 누가 언제 들어오는지 알고 싶어요. 다음엔요? 청소를 미룰 방법을 묻고 냄새도 알릴 거예요. 그 아침엔 조금만 더 자고 싶었어요."
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/ko/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "33층 전망을 두고 이사한 이유",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support. 고이아니아 Voca Brava Park View에서 도시를 내려다보려 했는데 위에서 드릴과 망치 소리가 나서 못 쉬었어요. 2026-12-13 Salaam Namaste 시내 이사 예약과 수리 새 방의 편안함 전망은요? [고이아니아] Voca Brava Park View에서 도시를 내려다보려 했는데 위에서 드릴과 망치 소리가 나서 못 쉬었어요. 또 뭐가 불편했어요? 침실과 욕실이 불편하고 접착제 냄새가 났어요. 변기 시트가 빠지고 타일과 창틀도 상했고 조명도 걱정됐죠. 공사와 관련 있는지는 몰라요. 어떻게 옮겼나요? [Airbnb]가 근처 숙소를 찾고 [남은 숙박비를 환불]해 줬어요. 12월 13일 Tai Studio Luxury까지 걸어갔죠. 등록에 시간이 좀 걸렸어요. 뭐가 도움 됐어요? 같은 동네에 머문 거요. 다음엔 사진과 메시지를 모아 둘래요. 변기 시트는 사진 한 장이면 되니까요."
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/ko/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "치킨과 페스토, 간직한 영수증",
    "lang": "ko",
    "label": "그리스 · 산토리니",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward. 산토리니에서 2026년 10월 30일 AB Vasilopoulos 부르불로점에 주문했어요. 당시 기록은 €60부터 무료였어요. 지금은 다시 물어봐야죠. 2026-11-01 Band Baaja Baaraat 섬에서 장보기 접시 위 재료 식품 표시와 보관 호텔로 배달받았나요? [산토리니]에서 2026년 10월 30일 AB Vasilopoulos 부르불로점에 주문했어요. 당시 기록은 €60부터 무료였어요. 지금은 다시 물어봐야죠. 저녁은요? 뜨거운 통닭, Barilla [페스토] 두 개와 Ribella 토마토 마늘 [후무스]요. 닭에 페스토가 잘 맞았어요. 그 뒤엔요? 배가 불편하고 재채기가 이어지다가 멈췄어요. 음식 때문인지는 검사하지 않았어요. 왜 영수증을 뒀어요? 의사에게 날짜와 품목을 알려 줄 수 있죠. 원인은 몰라도 원하는 시간에 방에서 먹는 건 또 하고 싶어요."
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/ko/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "아침 식사 뒤 호텔과 은행에 생긴 질문",
    "lang": "ko",
    "label": "브라질 · 포르탈레자",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza. 포르탈레자 Beach Class by Solemar의 도어록 키패드가 달라 보였어요. 완충했다고 생각한 옛 휴대폰은 97%였고요. 2026-11-15 Bank Chor 포르탈레자 숙소 메시지 확인 카드 기록과 출입 뭐가 눈에 띄었죠? [포르탈레자] Beach Class by Solemar의 [도어록 키패드]가 달라 보였어요. 완충했다고 생각한 옛 휴대폰은 97%였고요. 누가 들어왔나요? 단정 못 해요. 배터리는 저절로 줄고 기억도 흐릿하죠. 청소와 수리 기록을 묻고 싶었어요. 은행 연락은요? 폴란드 [Bank Millennium]에서 방콕으로 보낸 새 Prestige 카드 얘기였어요. 브라질에 있던 저는 활성화한 적이 없었죠. 확인할 건요? 공식 창구로 등록과 결제 여부를 묻고 싶었어요. 사기나 호텔과의 연관성은 확인되지 않았고 화면은 비공개예요."
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/ko/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "커피 내리기보다 어려운 출입 등록",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos. Tai Studio Luxo 원룸은 TV 칸막이 양쪽에 침대와 소파가 있었어요. 주방과 큰 냉장고 덕에 아침은 먹고 싶을 때 먹었죠. 2026-12-16 Rocket Singh – Salesman of the Year 세토르 부에누에서 일하기 집에서 커피 내리기 마트와 현관 방의 매력은요? Tai Studio Luxo [원룸]은 TV 칸막이 양쪽에 침대와 소파가 있었어요. [주방]과 큰 냉장고 덕에 아침은 먹고 싶을 때 먹었죠. 입구에선요? 다른 사람은 되는데 전 [얼굴 인식] 등록이 안 됐어요. 공동 호스트 말로는 주민부터 시험 중이었대요. 손님 출입법도 미리 알려 줬으면 했죠. 장은 얼마였어요? 총 R$164.75예요. 우유 R$8.79, Frutap 요구르트 800g R$11.49, 그래놀라 R$13.99, 빵 R$4.62, Nescafé 모카치노 170g R$27.89에 닭고기와 과일도 샀어요. 다시 간다면요? 출입법부터 묻고 빨강과 검정 Dolce Gusto로 달콤한 헤이즐넛 모카를 내릴래요."
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/ko/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "산토리니 예약 문제로 아테네에 간 사연",
    "lang": "ko",
    "label": "그리스 · 산토리니와 아테네",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected. 산토리니 Galatia Villas를 일찍 나와 아테네로 갔어요. Trip.com에서 2026년 10월 28일~11월 27일 30박에 US$1,037.91을 선결제했죠. 2026-11-06 New York 민원 담당 기관 아테네 길 찾기 섬에서 돌아오는 길 어떤 예약이었죠? [산토리니] Galatia Villas를 일찍 나와 [아테네]로 갔어요. [Trip.com]에서 2026년 10월 28일~11월 27일 30박에 US$1,037.91을 선결제했죠. 자료는요? 방과 공기가 걱정돼 사진을 찍었지만 사진만으론 건강 위험이나 범죄를 입증할 수 없어요. 관광경찰에서는요? 입구 층에서 3층, 5층, 다시 3층으로 갔죠. 섬에서 생긴 일이고 사진이 부족하다고 들었어요. 진술 접수 없이 아테네 경찰 본부를 안내받았어요. 뭐가 아쉬웠나요? 담당 부서와 사진 보낼 곳, 통역 여부요. 답답했지만 유착이나 부패의 증거는 아니에요. 다른 여행자에겐요? 예약과 메시지, 원본 사진을 챙기고 본 것과 질문을 나누세요. 층수보다 부서 이름을 기억하고 싶었어요."
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/ko/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "얼굴 등록과 욕실 속 여행 가방, 사흘의 기록",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation. 아파트에서 얼굴 등록을 하는데 목록에 폴란드가 없었어요. 몇 번 연락하니 등록됐다고 했어요. 2026-12-16–18 Befikre 일상 볼일 날씨와 숙박 등록 실내 환경 12월 16일 아침은요? [아파트]에서 [얼굴 등록]을 하는데 목록에 폴란드가 없었어요. 몇 번 연락하니 등록됐다고 했어요. 장은요? Cencosud에서 빵과 과일, 닭고기, 요구르트와 커피 등 R$120.93. R$200 내고 R$79.07 받았어요. 돌아와서는요? [에어컨]은 24°C였어요. 창문을 여니 고기와 향신료 같은 냄새가 나서 불편했어요. 측정하지 않아 출처는 몰라요. 이틀 뒤 찍은 사진은요? 욕실 선반에 여행 가방과 수건, 쇼핑백이 있었어요. 창밖은 어디 사는지, 이 사진은 어떻게 사는지 보여 줘요. 바란 건요? 접착제 냄새, 입마름과 두통도 있었지만 이유는 몰라요. 환기와 배관을 점검받고 조용히 커피 한잔 하고 싶었어요."
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/ko/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "새 룸메이트는 미니 냉장고",
    "lang": "ko",
    "label": "그리스 · 호텔 객실",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum. 미니 냉장고요. 위엔 후추 같은 알갱이가 있었어요. 투명 요리사가 조리대로 썼나 봐요. 2026-10-31 Dum Laga Ke Haisha 냉장고의 원리 객실 관리 소음과 여행 유머 새 친구는요? [미니 냉장고]요. 위엔 후추 같은 알갱이가 있었어요. 투명 요리사가 조리대로 썼나 봐요. 어떻게 했어요? 휴지로 닦으니 회색 현대미술이 됐죠. 그리스 [커피] 통이 지켜봤고요. 뭔지는 아직 몰라요. 밤의 특기는요? [소음]이요. 텅 비었는데 스위치도 플러그도 손에 안 닿아요. 웅, 딸깍. 멈췄나 싶으면 또 웅. 점수는요? 농담 삼아 청결 7/10, 닦고 나니 9/10, 열정은 10/10. 다음엔 꺼도 되는지 조용한 방이 있는지 물을래요."
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/ko/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "숙소 사진에 담기지 않는 것들",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort. 고이아니아의 고층 아파트 수영장과 발코니는 디지털 노마드에게 딱이었어요. 위층 드릴과 망치 소리는 안 찍히죠. 2026-12 Hichki 지역 서비스 예약과 객실 공사 소음과 생활 사진은 어땠어요? [고이아니아]의 [고층 아파트] 수영장과 발코니는 [디지털 노마드]에게 딱이었어요. 위층 드릴과 망치 소리는 안 찍히죠. 공기는요? 냄새가 난 시각과 바람 방향을 적었어요. 입마름과 두통도 있었죠. 가구, 접착제, 세제, 배관, 요리, 바깥 공기 중 원인은 점검 없인 몰라요. 일은요? 망치질이 책상까지 전해졌어요. 공사 시간을 알면 나가서 일했을 텐데요. 이젠 뭘 물어요? 환기, 주변 공사, 수리 연락처, 관리인과 직접 얘기할 수 있는지요. 다시 생기면요? 아프면 자리를 떠나 점검을 요청하고 증상이 계속되면 진료받겠어요. 가스 누출이 의심되면 긴급 신고하고요. 소리와 냄새로 고의를 입증할 순 없어요."
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/ko/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "공항에서 차를 탄 뒤 통역이 필요했던 이유",
    "lang": "ko",
    "label": "브라질 · 포르탈레자",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza. 2026년 11월 13일 핀투 마르칭스 공항에서 숙소까지 R$174,93였어요. 2026-11-23 Dhoom 포르탈레자 교통과 숙소 언어와 신고, 환율 결제 기록 앱 요금은요? 2026년 11월 13일 [핀투 마르칭스 공항]에서 숙소까지 [R$174,93]였어요. 몇 시간 뒤엔요? 승인한 기억이 없는 R$317,16이 따로 찍혔어요. 초록색 재킷도 차에 두고 온 것 같다고 알렸어요. 누구에게 알렸나요? 포르탈레자 [민경]에 자료를 냈어요. 최초 분류는 ‘Não Delituosa’, 관광객 담당 부서 추가 진술일은 11월 23일이었어요. 신고만으로 누구의 범죄도 입증되지 않아요. 통역은 왜요? 금액을 보여 주기는 쉽지만 한 건만 기억난다고 설명하려면 폴란드어와 포르투갈어 통역이 필요했어요. 해결됐나요? R$317,16은 아직 의문이에요. 자료 보낼 곳과 은행 내역 대조 담당자를 알고 싶었고 영사관의 통역 안내도 필요했어요."
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/ko/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "811호와 아침 6시 식사",
    "lang": "ko",
    "label": "브라질 · 고이아니아",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service. Vio.com 가격이 좋았어요. 고이아니아 Comfort Hotel에서 3성급 편안함을 기대했죠. 2026-12-05–06 Shuddh Desi Romance 지역 서비스 호텔 객실 관리 창문과 공기, 수면 왜 골랐나요? [Vio.com] 가격이 좋았어요. [고이아니아] Comfort Hotel에서 3성급 편안함을 기대했죠. 811호는요? 타일에 검은 알갱이, [줄눈] 변색, 창과 세면대 자국, 가구 흠집과 조명 틈이 보였어요. 때인지 습기 때문인지는 몰라요. 창문은요? 안전장치 때문에 약 12cm 열렸어요. 더 환기하고 싶었죠. 배전반 표시와 대피도는 고장의 증거가 아니에요. 아침 식사는요? 아침 6시쯤 직원이 큰 TV로 YouTube를 보게 해 줬어요. 공기가 달라진 느낌에 불편했지만 방이나 사람과 연결할 근거는 없었어요. 다시 묵을까요? 최근 사진과 청소, 수리, 환기에 관한 답을 먼저 볼래요. 큰 TV 앞 아침은 또 좋겠네요."
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/ko/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "발코니 너머 꽃과 바람에 날린 먼지",
    "lang": "ko",
    "label": "그리스 · 산토리니",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions. 산토리니 Galatia Villas 근처에 흰 건물과 꽃, 날리는 먼지가 보였어요. 서 있으니 몸이 안 좋았어요. 2026-10-31 Dil To Pagal Hai 섬의 지리 바람과 먼지 지도 실내와 해안 환경 뭐가 보였나요? [산토리니] Galatia Villas 근처에 흰 건물과 꽃, [날리는 먼지]가 보였어요. 서 있으니 몸이 안 좋았어요. 어디서 왔나요? [풍향]을 생각했지만 멀리서 왔는지 몰라요. 사진만으론 공기 성분이나 불편의 원인을 알 수 없어요. 숙소에 묻는다면요? 청소나 공사가 있었는지, 다른 손님도 먼지를 봤는지요. 아직 몰라요. 사진을 보여 주실래요? 네, 10월 31일 메모와 함께요. 꽃은 사진에, 그 아침의 느낌은 일기에 남았어요."
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/ko/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "빛바랜 장부와 낯선 전화",
    "lang": "ko",
    "label": "소설 · 스릴러",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information. 〔소설〕유럽과 남미를 오가며 숙소 얘기는 독자에게, 예산은 나만 보게 썼죠. 어느 아침 휴대폰 결제액과 숫자가 달랐어요. 2026-12-06 Ladies vs Ricky Bahl 여행자의 장부 메시지와 이야기 단서와 추측 여행 기록은요? 유럽과 남미를 오가며 숙소 얘기는 독자에게, [예산]은 나만 보게 썼죠. 어느 아침 휴대폰 결제액과 숫자가 달랐어요. 이야기의 시작은요? [스릴러]라면 기차에서 낯선 이를 만나겠죠. 내 [미스터리]는 두 번 읽은 문자와 전화였어요. 낯선 남자가 내 돈을 설명하더니 “지금 당장”이랬죠. 그래서요? 1분 달라며 공책을 반 갈랐죠. 왼쪽은 날짜와 금액, 영수증 번호, 오른쪽은 질문. ‘빛바랜 장부’라 이름 붙였어요. 오른쪽만 꽉 찼죠. 처음 지운 이름은요? 전화를 건 사람요. 왼쪽에서 오른쪽으로 옮겨 물음표를 붙였어요. 누구한테 읽어 줬어요? 옛 친구가 “길어?” 하길래 “어느 쪽을 듣느냐에 달렸지.” 왼쪽부터 시작했어요."
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/ko/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "두 개의 검은 태양과 SEO 바보",
    "lang": "ko",
    "label": "소설 · 풍자",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy. 〔소설〕산토리니는 작은 가게도 홍보팀이 있지. 검색 엔진은 변덕쟁이고. 외눈박이 키클롭스인 나와 쌍둥이 검은 태양이 섬 최고의 땅을 차지했어. 검색 첫 페이지! 2026-11-01 Bunty Aur Babli 신화와 홍보 웃음을 주는 말투 이야기의 무대 야니스, 비밀 조직이 뭘 해요? [산토리니]는 작은 가게도 홍보팀이 있지. [검색 엔진]은 변덕쟁이고. 외눈박이 [키클롭스]인 나와 쌍둥이 검은 태양이 섬 최고의 땅을 차지했어. 검색 첫 페이지! 왜 비밀이죠? 하나 숨기면 누가 별 다섯 개에 길 안내까지 올리거든. 검은 태양과 나무 지도는요? 비싼 전등갓이지. 지도는 가게 상품이고. SEO 담당은 뭘 했죠? 메뉴, 수건, 명함에 전부 ‘섬 최고의 경험’이라 썼어. 점심을 검색하니 목욕 수건이 1등이더군. 진짜 바람은요? 여섯 시간씩 후기 안 읽고 휴가를 즐기는 거지. 노을은 어디서 보죠? 야니스가 속삭였다. 수첩을 꺼내자 그가 두 손을 모았다. “제발, 방금 숨겼다고!”"
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/ko/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "티백 미스터리",
    "lang": "ko",
    "label": "소설 · 추리 소설",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions. 〔소설〕그리스에서 조용히 일하려고 주전자에 물을 담고 티백을 열었어요. 앉으니 머리가 아팠죠. 2026-10-30 Detective Byomkesh Bakshy! 탐정의 책장 미스터리 전개 차와 그리스 아침 계획은요? [그리스]에서 조용히 일하려고 [주전자]에 물을 담고 [티백]을 열었어요. 앉으니 머리가 아팠죠. 첫 단서는요? 숟가락으로 편 봉투에 숫자 하나, 상자에 또 하나. 뒤집으니 세 번째! 두 번째를 거꾸로 본 거였죠. 한 시간 뒤엔요? 차는 식고 기사 세 편은 다 다른 얘기였어요. 용의자 티백은 묵비권을 행사했죠. 확실한 건요? 차를 마셨고 머리가 아팠고 기계가 숫자를 찍어요. 원인은 몰라요. 쉬어 보고 계속되면 병원에 가기로 했죠. 다음 날은요? 접시 밑에 숫자가 보였어요. 도로 놓았죠. 일단 아침부터."
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/ko/journal/two-alligators-da-nang-beach-satire.html",
    "title": "다낭 악어 둘의 특별 할인",
    "lang": "ko",
    "label": "소설 · 동물 이야기",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness. 〔소설〕다낭 해변에서 장사하러요. 악어 둘이 검정 모자와 빨강 모자를 썼죠. 명함만 꺼내면 모래에 떨어져요. 2026-02-27 Bunty Aur Babli 2 말하는 동물 판매 멘트 베트남 해안 차려입고 어디 가세요? [다낭] 해변에서 장사하러요. [악어] 둘이 검정 모자와 빨강 모자를 썼죠. 명함만 꺼내면 [모래]에 떨어져요. 첫 손님에겐요? 검정 모자가 “잊지 못할 해변 체험 특가!” 하자 빨강 모자가 하도 끄덕여 눈까지 가려졌죠. 손님은 뭐랬어요? “가격은 알겠는데 뭘 줘요?” “잊지 못할 경험이요.” “그러니까 뭘요?” “잊지 못할 혼란이요.” 고맙다며 가더군요. 뭘 잊었죠? 멘트만 외우다 팔 물건을 안 정했어요. “보이는 걸 팔자.” “난 안 보여.” 모자를 올리는 순간 둘 다 “아!” 오후엔요? 빨강과 검정에 각각 가격표를 달았죠. “돈 내면 뭘 줘요?” “모자요.” 첫 판매 성공!"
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
      const label = active ? '저장 취소' : '저장';
      b.title = label;
      b.setAttribute('aria-label', label);
    });
    all('.saved').forEach(a => {
      a.hidden = false;
      a.textContent = saved.size ? '저장함 (' + saved.size + ')' : '저장함';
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
        b.textContent = '삭제';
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
      location.replace('/ko/fiction/');
      return;
    }
    const mode = ['brazil','greece','portugal','vietnam','saved'].includes(hash) ? hash : 'all';
    const onlySaved = mode === 'saved';
    document.title = onlySaved ? '저장한 글 | Global Travel Turist' : initialTitle;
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
    if (!results.children.length) results.textContent = '다른 검색어를 입력해 보세요.';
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
    let message = saved.has(id) ? '저장했어요' : '저장을 취소했어요';
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch (_) { message = '저장할 수 없어 이 페이지에서만 적용돼요.'; }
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
