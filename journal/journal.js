// One catalog serves search and bookmarks. The fiction flag separates both collections.
(() => {
  const catalog = [
  {
    "key": "two-cities-two-rhythms-hong-kong-goiania",
    "href": "/posts/two-cities-two-rhythms-hong-kong-goiania/",
    "title": "Hong Kong and Goiânia on Foot",
    "lang": "en",
    "label": "Field notes · 28 Dec 2026",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia city comparison Two Cities, Two Rhythms: Hong Kong and Goiânia How do two cities feel on foot? Compare Hong Kong’s ferries and steep hills with the broad avenues and shaded public spaces of Goiânia, Brazil."
  },
  {
    "key": "broken-elevator-hong-kong-memo-in-dna-goiania",
    "href": "/posts/broken-elevator-hong-kong-memo-in-dna-goiania/",
    "title": "A Broken Elevator, a Memo and Two Cities",
    "lang": "en",
    "label": "Field notes · 28 Dec 2026",
    "fiction": false,
    "keywords": "Hong Kong and Goiânia travel essay Broken Elevator Hong Kong Memo in DNA Goiania A stalled elevator and a short memo lead to a reflection on Hong Kong, Goiânia and the traces people leave as they travel."
  },
  {
    "key": "digital-nomad-life-goiania-brazil",
    "href": "/journal/digital-nomad-life-goiania-brazil.html",
    "title": "What R$120.93 Bought Me in Goiânia",
    "lang": "en",
    "label": "Brazil · Goiânia · 2 min read",
    "fiction": false,
    "keywords": "Goiânia grocery costs for digital nomads Quality Over Quantity: My Digital Nomad Life in Goiânia, Brazil Brazil, Goiânia, Digital Nomad, Setor Bueno, Slow Travel, Brazilian Food Goiânia My slow travel experience in Setor Bueno, Goiânia, exploring modern accommodation, Brazilian coffee and a R$120.93 grocery haul."
  },
  {
    "key": "celina-hotel-apartment-da-nang-customer-journey",
    "href": "/journal/celina-hotel-apartment-da-nang-customer-journey.html",
    "title": "My Stay at Celina Hotel & Apartment in Da Nang",
    "lang": "en",
    "label": "Vietnam · Da Nang · 2 min read",
    "fiction": false,
    "keywords": "Celina Hotel and Apartment Da Nang review My Stay at Celina Hotel & Apartment in Da Nang: A Customer Journey Review Vietnam, Da Nang, Trip.com, Hotel Reviews, Customer Experience, Solo Travel Da Nang A first-person review of Celina Hotel & Apartment in Da Nang, from Trip.com booking and breakfast service to an unusual departure experience."
  },
  {
    "key": "tap-lounge-lisbon-airport-travel-diary",
    "href": "/journal/tap-lounge-lisbon-airport-travel-diary.html",
    "title": "An Uncomfortable Stop at Lisbon Airport’s TAP Lounge",
    "lang": "en",
    "label": "Portugal · Lisbon · 2 min read",
    "fiction": false,
    "keywords": "Lisbon Airport TAP lounge experience An Uncomfortable Moment in the TAP Lounge at Lisbon Airport Portugal, Lisbon Airport, TAP, Airport Lounge, Travel Diary, Passenger Comfort Lisbon A personal account of feeling unwell in the TAP Lounge at Lisbon Airport and questions about comfort and indoor conditions."
  },
  {
    "key": "santorini-athens-taxi-price-comparison",
    "href": "/journal/santorini-athens-taxi-price-comparison.html",
    "title": "Comparing Taxi Fares in Santorini and Piraeus",
    "lang": "en",
    "label": "Greece · Santorini · 2 min read",
    "fiction": false,
    "keywords": "Santorini ferry port taxi and Piraeus fares Santorini to Athens: How I Saved Money on Greek Taxis Greece, Santorini, Athens, Piraeus, Taxi Prices, Travel Tips Santorini A first-person comparison of a €30 Santorini port taxi and a €6 Uber ride after arriving in Piraeus, versus a €15 quote."
  },
  {
    "key": "fortaleza-beach-class-facial-recognition-access-denied",
    "href": "/journal/fortaleza-beach-class-facial-recognition-access-denied.html",
    "title": "When My Fortaleza Booking and the Door Scanner Disagreed",
    "lang": "en",
    "label": "Brazil · Fortaleza · 2 min read",
    "fiction": false,
    "keywords": "Beach Class by Solemar Fortaleza guest access Access Denied in Fortaleza: When a Three-Night Booking Becomes Two in the System Fortaleza, Brazil, Trip.com, Facial Recognition, Smart Buildings, Accommodation Fortaleza My experience with an incorrect check-out date and an unauthorized-access message at a Fortaleza condominium despite a confirmed Trip.com booking."
  },
  {
    "key": "santorini-brown-spots-door-coastal-maintenance",
    "href": "/journal/santorini-brown-spots-door-coastal-maintenance.html",
    "title": "What Left Brown Marks on a Santorini Door?",
    "lang": "en",
    "label": "Greece · Santorini · 2 min read",
    "fiction": false,
    "keywords": "Santorini coastal building maintenance The Brown Spots of Santorini: What Happens to Buildings by the Aegean Sea? Greece, Santorini, Architecture, Building Maintenance, Coastal Travel, Photography Santorini Observations of unusual brown discoloration on a decorative Santorini door, exploring corrosion, moisture and ageing window materials."
  },
  {
    "key": "brazil-cash-no-change-pix-travel",
    "href": "/journal/brazil-cash-no-change-pix-travel.html",
    "title": "Why My R$100 Note Couldn’t Buy Pizza in Goiânia",
    "lang": "en",
    "label": "Brazil · Goiânia & Fortaleza · 2 min read",
    "fiction": false,
    "keywords": "paying with cash and cards in Brazil No Change, No Pizza? A European Tourist Discovers Brazil's Digital Payments Brazil, Goiânia, Fortaleza, Pix, Travel Money, Travel Tips Goiânia & Fortaleza A humorous account of paying with cash, finding change and encountering digital payments in Goiânia and Fortaleza."
  },
  {
    "key": "athens-hotel-housekeeping-room-privacy",
    "href": "/journal/athens-hotel-housekeeping-room-privacy.html",
    "title": "A 10:30 a.m. Wake-Up Near Athens",
    "lang": "en",
    "label": "Greece · Athens · 2 min read",
    "fiction": false,
    "keywords": "hotel housekeeping and privacy in Athens An Unwanted Wake-Up: Privacy and Housekeeping in an Athens Hotel Greece, Athens, Hotel Experience, Housekeeping, Guest Privacy, Travel Diary Athens A personal Athens-area hotel diary about an unexpected morning room-door opening and questions about housekeeping, privacy and comfort."
  },
  {
    "key": "changing-airbnb-apartments-goiania-refund",
    "href": "/journal/changing-airbnb-apartments-goiania-refund.html",
    "title": "How I Changed Apartments in Goiânia With Airbnb’s Help",
    "lang": "en",
    "label": "Brazil · Goiânia · 2 min read",
    "fiction": false,
    "keywords": "Airbnb refund for unused nights in Goiânia Changing Apartments in Goiânia: How Airbnb Support Helped Me Move Goiânia, Brazil, Airbnb, Accommodation Reviews, Digital Nomad Goiânia My experience moving from a 33rd-floor apartment to a new condominium in Goiânia, with help and a refund from Airbnb support."
  },
  {
    "key": "santorini-supermarket-delivery-ab-vasilopoulos-diary",
    "href": "/journal/santorini-supermarket-delivery-ab-vasilopoulos-diary.html",
    "title": "Ordering Groceries to My Hotel in Santorini",
    "lang": "en",
    "label": "Greece · Santorini · 2 min read",
    "fiction": false,
    "keywords": "AB Vasilopoulos grocery delivery Santorini Grocery Delivery in Santorini: A Delicious Dinner and an Unexpected Reaction Santorini, Greece, Grocery Delivery, AB Vasilopoulos, Travel Food, Personal Diary Santorini A Santorini supermarket-delivery experience, a homemade chicken-and-pesto dinner and a personal account of unexplained discomfort afterward."
  },
  {
    "key": "fortaleza-hotel-keypad-bank-notification",
    "href": "/journal/fortaleza-hotel-keypad-bank-notification.html",
    "title": "Two Questions I Had After Breakfast in Fortaleza",
    "lang": "en",
    "label": "Brazil · Fortaleza · 2 min read",
    "fiction": false,
    "keywords": "Fortaleza hotel door keypad diary A Hotel Door Keypad and an Unexpected Bank Notification in Fortaleza Fortaleza, Brazil, Travel Diary, Hotel Security, Banking, Digital Nomad Fortaleza A travel diary about an unexplained hotel keypad observation and a separate Bank Millennium notification while staying in Fortaleza."
  },
  {
    "key": "setor-bueno-goiania-smart-condo-groceries",
    "href": "/journal/setor-bueno-goiania-smart-condo-groceries.html",
    "title": "A Week in Setor Bueno, From the Front Door to the Coffee Maker",
    "lang": "en",
    "label": "Brazil · Goiânia · 2 min read",
    "fiction": false,
    "keywords": "Setor Bueno studio and grocery prices A Week in Setor Bueno: Smart Condos, Coffee and Brazilian Groceries Goiânia, Setor Bueno, Digital Nomad, Brazil, Grocery Prices, Coffee Goiânia A week living in Setor Bueno, Goiânia, with smart-condo access issues, Brazilian grocery prices and hazelnut mochaccinos."
  },
  {
    "key": "athens-tourist-police-santorini-complaint-experience",
    "href": "/journal/athens-tourist-police-santorini-complaint-experience.html",
    "title": "Taking a Santorini Accommodation Question to Athens",
    "lang": "en",
    "label": "Greece · Athens · 2 min read",
    "fiction": false,
    "keywords": "Athens tourist police accommodation complaint Trying to File a Tourist Complaint in Athens: My Santorini Experience Greece, Athens, Santorini, Tourist Police, Trip.com, Consumer Experience Athens A personal account of attempting to report a Santorini accommodation concern at a tourist police office in Athens and being redirected."
  },
  {
    "key": "goiania-apartment-diary-indoor-comfort",
    "href": "/journal/goiania-apartment-diary-indoor-comfort.html",
    "title": "Three Days of Settling Into a Goiânia Studio",
    "lang": "en",
    "label": "Brazil · Goiânia · 2 min read",
    "fiction": false,
    "keywords": "Goiânia apartment balcony diary When My Apartment Stopped Feeling Like Home: A Goiânia Diary Goiânia, Brazil, Travel Diary, Indoor Air Quality, Solo Travel, Digital Nomad Goiânia A personal Goiânia travel diary about smart-condo registration, unfamiliar balcony odors and the importance of comfortable accommodation."
  },
  {
    "key": "greek-hotel-mini-fridge-cleanliness-funny-review",
    "href": "/journal/greek-hotel-mini-fridge-cleanliness-funny-review.html",
    "title": "My Noisy Roommate in Greece Was a Mini-Fridge",
    "lang": "en",
    "label": "Greece · Greece · 2 min read",
    "fiction": false,
    "keywords": "noisy hotel mini-fridge in Greece Hotel Hopping: The Mini-Fridge That Wouldn't Let Me Sleep Greece, Hotel Hopping, Hotel Reviews, Travel Humor, Cleanliness Greece A funny hotel-hopping story from Greece about cleaning a dusty mini-fridge and trying to sleep beside its persistent hum."
  },
  {
    "key": "goiania-luxury-apartment-noise-air-quality-diary",
    "href": "/journal/goiania-luxury-apartment-noise-air-quality-diary.html",
    "title": "What Goiânia Rental Photos Couldn’t Tell Me",
    "lang": "en",
    "label": "Brazil · Goiânia · 3 min read",
    "fiction": false,
    "keywords": "Goiânia apartment noise and maintenance When a Luxury Apartment Doesn't Feel Comfortable: My Goiânia Travel Diary Brazil, Goiânia, Airbnb, Indoor Air Quality, Accommodation Reviews, Digital Nomad Goiânia A Goiânia travel diary about modern apartments, construction noise, unusual odors and the importance of guest comfort."
  },
  {
    "key": "fortaleza-spor-uber-oplata-polski-tlumacz",
    "href": "/journal/fortaleza-spor-uber-oplata-polski-tlumacz.html",
    "title": "Przejazd z lotniska w Fortalezie i problem z uzyskaniem pomocy tłumacza",
    "lang": "pl",
    "label": "Brazil · Fortaleza · 2 min read · PL",
    "fiction": false,
    "keywords": "Fortaleza opłata za przejazd z lotniska Fortaleza: Spór o dodatkową opłatę za przejazd i potrzeba tłumacza Brazylia, Fortaleza, Uber, Polski Turysta, Policja, Podróże, Tłumacz Fortaleza Relacja polskiego turysty o spornej opłacie R$317,16 w Fortalezie, zgłoszeniu na policję i potrzebie tłumacza."
  },
  {
    "key": "comfort-hotel-goiania-room-811-vio-review",
    "href": "/journal/comfort-hotel-goiania-room-811-vio-review.html",
    "title": "Room 811 in Goiânia, From the Floor Tiles to Breakfast",
    "lang": "en",
    "label": "Brazil · Goiânia · 2 min read",
    "fiction": false,
    "keywords": "Hotel Comfort Goiânia room review A Cheap Hotel Deal Turned Into a Disappointment: Room 811 in Goiânia Brazil, Goiânia, Hotel Reviews, Vio.com, Hotel Cleanliness, Accommodation Goiânia My Vio.com booking at Hotel Comfort in Goiânia, with observations on room cleanliness, tile stains, maintenance and breakfast service."
  },
  {
    "key": "santorini-windy-morning-dust-travel-diary",
    "href": "/journal/santorini-windy-morning-dust-travel-diary.html",
    "title": "A Windy Morning on My Balcony in Santorini",
    "lang": "en",
    "label": "Greece · Santorini · 2 min read",
    "fiction": false,
    "keywords": "Santorini windy morning diary A Windy Morning in Santorini: When Dust Interrupted My Stay Santorini, Greece, Travel Diary, Outdoor Environment, Accommodation Santorini A short Santorini travel diary about airborne dust, a balcony view and questions about local environmental conditions."
  },
  {
    "key": "pale-ledger-fiction-financial-thriller",
    "href": "/journal/pale-ledger-fiction-financial-thriller.html",
    "title": "The Pale Ledger",
    "lang": "en",
    "label": "Fiction · Thriller · 2 min read",
    "fiction": true,
    "keywords": "fictional financial travel thriller The Pale Ledger: A Financial Thriller on the Road Fiction, Travel Thriller, Creative Writing, Digital Identity Thriller An explicitly fictional financial thriller about an international traveler, a mysterious payment discrepancy and the power of verified information."
  },
  {
    "key": "double-black-sun-double-seo-idiot-santorini-satire",
    "href": "/journal/double-black-sun-double-seo-idiot-santorini-satire.html",
    "title": "The Double Black Sun and the Double SEO Idiot",
    "lang": "en",
    "label": "Fiction · Satire · 2 min read",
    "fiction": true,
    "keywords": "Santorini marketing satire The Double Black Sun and the Double SEO Idiot: A Santorini Comedy Fiction, Satire, Santorini, Travel Humor, SEO Satire An absurd fictional Santorini interview about a Cyclops, a mysterious lampshade and a disastrous digital marketing strategy."
  },
  {
    "key": "tea-bag-mystery-fiction-hotel-detective",
    "href": "/journal/tea-bag-mystery-fiction-hotel-detective.html",
    "title": "The Tea Bag Mystery",
    "lang": "en",
    "label": "Fiction · Mystery · 2 min read",
    "fiction": true,
    "keywords": "Greek hotel detective fiction The Tea Bag Mystery: A Hotel Detective Story Fiction, Travel Humor, Short Story, Greece Mystery A fictional Greek hotel detective story about a cup of tea, a headache and the dangers of jumping to conclusions."
  },
  {
    "key": "two-alligators-da-nang-beach-satire",
    "href": "/journal/two-alligators-da-nang-beach-satire.html",
    "title": "The Two Alligators of Da Nang Beach",
    "lang": "en",
    "label": "Fiction · Satire · 2 min read",
    "fiction": true,
    "keywords": "Da Nang beach satire The Two Alligators of Da Nang Beach: A Satirical Travel Story Fiction, Vietnam, Da Nang, Travel Humor, Satire Satire A playful fictional Da Nang beach fable featuring two alligators in hats and a lesson about confusing sales offers and travel awareness."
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
      const label = active ? 'Remove from saved' : 'Save story';
      b.title = label;
      b.setAttribute('aria-label', label);
    });
    all('.saved').forEach(a => {
      a.hidden = false;
      a.textContent = saved.size ? 'Saved (' + saved.size + ')' : 'Saved';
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
        b.textContent = 'Remove';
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
    document.title = onlySaved ? 'Saved Stories | Global Travel Turist' : initialTitle;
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
    const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l');
    const terms = normalize($('#term').value).trim().split(/\s+/);
    const results = $('#results');
    results.textContent = '';
    catalog.forEach(p => {
      if (p.fiction !== document.body.classList.contains('fiction')) return;
      const text = normalize([p.title,p.label,p.keywords].join(' '));
      if (terms.every(t => text.includes(t))) results.append(result(p));
    });
    if (!results.children.length) results.textContent = 'No matches. Try a different word.';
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
    let message = saved.has(id) ? 'Story saved' : 'Removed from saved';
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch (_) { message = 'Storage is unavailable. This change lasts only on this page.'; }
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
