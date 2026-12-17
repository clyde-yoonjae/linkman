(async function () {
  "use strict";
  const app = document.getElementById("app");
  const layer = document.getElementById("layer");
  const notice = document.getElementById("notice");
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10H15v-6H9v6H3z"/>',
    glasses:
      '<path d="m3 12 1.6-6.2c.3-1 1-1.6 2-1.6M21 12l-1.6-6.2c-.3-1-1-1.6-2-1.6m-7 9.5a1.9 1.9 0 0 1 3.4 0"/><circle cx="6.7" cy="14" r="4"/><circle cx="17.3" cy="14" r="4"/>',
    cart: '<path d="M2.5 4h2.7l2 10.2h10.6l2.3-7.1H6"/><circle cx="9" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/>',
    keyboard:
      '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M5.5 10h.5m3 0h.5m3 0h.5m3 0h.5M6 14h2m2.5 0h7"/>',
    weather:
      '<path d="M6.5 19h10a4.5 4.5 0 1 0-.7-9A6 6 0 0 0 4.5 12 3.7 3.7 0 0 0 6.5 19Z"/>',
    book: '<path d="M3 5c3-.7 6.4-.3 9 1.5C14.6 4.7 18 4.3 21 5v14c-3-.7-6.4-.3-9 1.5-2.6-1.8-6-2.2-9-1.5zm9 1.5v14"/>',
    meal: '<path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18m10 0v-7h-3V8c0-3 1-5 3-5z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
    settings:
      '<path d="m10 3-.6 2.3-2 .9-2.2-.7-1.9 3.3 1.6 1.6-.1 2.4-1.5 1.7 1.9 3.2 2.2-.6 2 .9.6 2.2h4l.6-2.2 2-.9 2.2.6 1.9-3.2-1.6-1.7v-2.4l1.6-1.6-1.9-3.3-2.2.7-2-.9L14 3z"/><circle cx="12" cy="11.7" r="3"/>',
    pin: '<path d="m8 3 8 0-1 3v4l3 3v2H6v-2l3-3V6zM12 15v6"/>',
    link: '<path d="m10 13 4-4m-6.3 2.4-2 2a3.7 3.7 0 0 0 5.2 5.3l3.4-3.4a3.6 3.6 0 0 0 0-5.2m1.8 2.4 2.1-2.1a3.7 3.7 0 0 0-5.2-5.2L9.6 8.6a3.7 3.7 0 0 0 0 5.2"/>',
    archive:
      '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a1.3 1.3 0 0 0 1.3 1.3h11.4A1.3 1.3 0 0 0 19 19V9m-9 4h4"/>',
    grid: '<rect x="3.4" y="3.4" width="7" height="7" rx="1.6"/><rect x="13.6" y="3.4" width="7" height="7" rx="1.6"/><rect x="3.4" y="13.6" width="7" height="7" rx="1.6"/><rect x="13.6" y="13.6" width="7" height="7" rx="1.6"/>',
    sliders:
      '<path d="M3 7h10m4 0h4M3 17h4m4 0h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    left: '<path d="m14.5 5-7 7 7 7"/>',
    right: '<path d="m9.5 5 7 7-7 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    more: '<circle cx="4.7" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19.3" cy="12" r="1" fill="currentColor"/>',
    folder:
      '<path d="M3 7a2 2 0 0 1 2-2h4l2.2 2h7.5A2.3 2.3 0 0 1 21 9.3V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    palette:
      '<path d="M12 3a9 9 0 1 0 0 18c1.9 0 2.2-1.4 1.4-2.6-.8-1.6.2-2.8 1.9-2.8h1.4c3.5 0 5.2-2.8 4.3-6A9.3 9.3 0 0 0 12 3z"/><circle cx="7.4" cy="10" r=".8"/><circle cx="11" cy="7" r=".8"/><circle cx="15.7" cy="8" r=".8"/>',
    compass:
      '<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.2 5.2-5.2 2.2 2.2-5.2z"/>',
    cup: '<path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zm12 1h2a2.5 2.5 0 0 1 0 5h-2M6 4v1m4-1v1"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
    face: '<path d="M4 9V6a2 2 0 0 1 2-2h3m6 0h3a2 2 0 0 1 2 2v3m0 6v3a2 2 0 0 1-2 2h-3m-6 0H6a2 2 0 0 1-2-2v-3m4.5-6v1m7-1v1m-4 0v3h1m-4 2a4 4 0 0 0 6 0"/>',
    image:
      '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.2" cy="8.2" r="1.6"/><path d="m4 18 5-5 3 3 3.5-5 4.5 5"/>',
    edit: '<path d="m4 16 11-11 4 4L8 20l-5 1zM13 7l4 4"/>',
    trash: '<path d="M3 6h18M8 6l1-3h6l1 3m-11 0 1 14h12l1-14m-9 4v6m4-6v6"/>',
    external:
      '<path d="M13 4h7v7m0-7L10 14m-1-9H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    backspace: '<path d="m3 12 6-8h12v16H9zm9-3 6 6m0-6-6 6"/>',
    sort: '<path d="M4 6h16M4 12h11M4 18h6"/>',
    shield:
      '<path d="m12 3 8 3v5c0 4.4-3.1 7.7-8 10-4.9-2.3-8-5.6-8-10V6z"/><path d="m8.5 11.7 2.4 2.4 4.6-4.6"/>',
  };
  const ico = (name) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.link}</svg>`;
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  const colors = [
    ["#6345ae", "#eee8fc"],
    ["#9b4e2a", "#fbe9db"],
    ["#377260", "#e3f2e9"],
    ["#376a98", "#e6eff9"],
    ["#9d4c70", "#fae8f0"],
    ["#74651c", "#f8f1d2"],
  ];
  const initialCats = [
    ["design", "", "디자인", 0, "palette"],
    ["travel", "", "여행", 1, "compass"],
    ["jeju", "travel", "제주", 1, "folder"],
    ["architecture", "jeju", "건축", 1, "folder"],
    ["coast", "jeju", "해안", 1, "folder"],
    ["life", "", "라이프", 2, "cup"],
    ["dev", "", "개발", 3, "code"],
  ].map(([id, parentId, name, color, icon]) => ({
    id,
    parentId,
    name,
    color,
    icon,
  }));
  const sample = [
    [
      "그래픽 포스터의 색과 형태",
      "https://www.designspiration.com/",
      "design",
      ["영감"],
      "prints",
      "인쇄물에서 눈여겨본 색 조합. 다음 포스터를 만들 때 다시 보기.",
    ],
    [
      "책과 커피가 있는 오후",
      "https://www.magazine-b.com/",
      "life",
      ["가보고 싶은"],
      "cafe",
      "조용히 책을 읽고 싶은 주말에.",
    ],
    [
      "제주 해안 드라이브 코스",
      "https://www.visitjeju.net/kr",
      "coast",
      ["주말"],
      "coast",
      "해안길을 따라 들러 보고 싶은 곳들.",
    ],
    [
      "제주, 건축을 따라 걷는 여행",
      "https://www.visitjeju.net/",
      "architecture",
      ["가보고 싶은", "영감"],
      "museum",
      "빛이 닿는 시간에 들러 보고 싶은 건축 공간. 외벽과 계단의 색을 기억해 두기.",
      ["혼자 여행", "사진 명소"],
    ],
    [
      "웹 접근성 참고 문서",
      "https://developer.mozilla.org/ko/",
      "dev",
      ["참고자료"],
      "",
      "작업을 시작하기 전에 찾아볼 문서.",
    ],
    [
      "타입과 레이아웃 레퍼런스",
      "https://www.behance.net/",
      "design",
      ["참고자료"],
      "",
      "한글 제목과 본문 조판 참고.",
    ],
  ].map(([title, url, categoryId, badges, art, note, keywords = []], i) => ({
    id: `sample${i}`,
    title,
    url,
    categoryId,
    badges,
    keywords,
    photos: art ? [`./assets/${art}.jpg`] : [],
    cover: 0,
    note,
    pinned: i === 3 || i === 1,
    created: 100 - i,
  }));
  const libraries = {
    personal: "linkman.library.v1",
    daily: "linkman.daily.v1",
  };
  const MODE = "linkman.mode.v1", LOCK = "linkman.pin.v1";
  const listStyleKey = "linkman.list-style.v1";
  const androidRecords = new Map();
  let libraryStore;
  if (window.Capacitor?.getPlatform?.() === "android") {
    try {
      libraryStore = await new Promise((resolve, reject) => {
        const open = indexedDB.open("linkman-libraries", 1);
        open.onupgradeneeded = () => open.result.createObjectStore("libraries");
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const database = open.result;
          const transaction = database.transaction("libraries");
          const table = transaction.objectStore("libraries");
          for (const key of [...Object.keys(libraries), MODE, LOCK, listStyleKey]) {
            const get = table.get(key);
            get.onsuccess = () => {
              if (get.result !== undefined) androidRecords.set(key, get.result);
            };
          }
          transaction.oncomplete = () => resolve(database);
          transaction.onabort = () => { database.close(); reject(transaction.error); };
        };
      });
    } catch {
      const retry = document.createElement("button");
      retry.textContent = "다시 열기";
      retry.onclick = () => location.reload();
      app.replaceChildren("보관함을 열 수 없습니다. 기기 저장 공간을 확인해 주세요. ", retry);
      return;
    }
  }
  function originalDailyLibrary() {
    const categories = [
      { id: "routine", parentId: "", name: "생활", icon: "weather", color: 3 },
      { id: "food", parentId: "", name: "요리", icon: "meal", color: 1 },
      { id: "books", parentId: "", name: "독서", icon: "book", color: 2 },
    ];
    const links = [
      [
        "weather",
        "오늘의 날씨",
        "https://www.weather.go.kr/",
        "routine",
        "매일",
        "외출 전에 동네 예보 확인하기.",
      ],
      [
        "recipes",
        "저녁 메뉴 고르기",
        "https://www.10000recipe.com/",
        "food",
        "집밥",
        "집에 있는 재료로 만들 수 있는 요리.",
      ],
      [
        "library",
        "도서관에서 읽을 책",
        "https://www.nl.go.kr/",
        "books",
        "읽을거리",
        "다음에 빌릴 책 찾아보기.",
      ],
      [
        "map",
        "대중교통 길찾기",
        "https://map.kakao.com/",
        "routine",
        "외출",
        "버스와 지하철 경로 확인하기.",
      ],
    ].map(([id, title, url, categoryId, badge, note], index) => ({
      id,
      title,
      url,
      categoryId,
      badges: [badge],
      keywords: [],
      photos: [],
      cover: 0,
      note,
      pinned: index === 0,
      created: 100 - index,
    }));
    return { version: 2, links, categories };
  }
  function dailyLibrary() {
    const deals = "daily-deals",
      keyboards = "daily-keyboards";
    const coupang = (query) =>
      "https://www.coupang.com/np/search?q=" + encodeURIComponent(query);
    const links = [
      {
        id: "lint-refills",
        categoryId: deals,
        title: "돌돌이 리필 6개 묶음",
        url: coupang("코멧 사선컷팅 테이프 클리너 리필 6개"),
        badges: ["재구매"],
        keywords: ["코멧", "테이프클리너", "청소"],
        note: "마지막 롤 뜯으면 주문하기. 한 롤에 천 원 밑이면 괜찮음.",
      },
      {
        id: "b1-retro",
        categoryId: keyboards,
        title: "월급날 다시 볼 키크론 B1 Pro",
        url: "https://keychron.kr/products/b1pro-retro",
        badges: ["찜"],
        keywords: ["레트로", "무선 키보드", "키크론"],
        note: "레트로 레드가 딱 내 취향. 사기 전에 책상 매트 위에 자리가 얼마나 남는지 재보기.",
        photos: ["./assets/b1-retro.jpg"],
      },
      {
        id: "bedside-cable",
        categoryId: deals,
        title: "침대 옆 충전선은 2m짜리로",
        url: coupang("C to C 충전 케이블 2m 2개"),
        badges: ["가격 비교"],
        keywords: ["C타입", "케이블", "충전기"],
        note: "지금 쓰는 건 돌아누우면 빠짐. 두 개 묶음이 더 싸면 하나는 가방에 넣어두기.",
      },
      {
        id: "mx-keys-mini",
        categoryId: keyboards,
        title: "매장에서 쳐본 MX Keys Mini",
        url: "https://www.logitech.com/ko-kr/shop/p/mx-keys-mini.920-010512",
        badges: ["중고도 보기"],
        keywords: ["로지텍", "로즈핑크", "무선 키보드"],
        note: "스페이스바 느낌은 이쪽이 좋았음. 로즈핑크 중고 매물도 한번 찾아보기.",
        photos: ["./assets/mx-keys-mini.jpg"],
      },
    ].map((link, index) => ({
      photos: [],
      cover: 0,
      pinned: index === 1,
      created: 100 - index,
      ...link,
    }));
    return {
      version: 2,
      seedRevision: 2,
      links,
      categories: [
        {
          id: deals,
          parentId: "",
          name: "쿠팡 싸게 살 것",
          icon: "cart",
          color: 1,
        },
        {
          id: keyboards,
          parentId: "",
          name: "사고 싶은 키보드",
          icon: "keyboard",
          color: 0,
        },
      ],
    };
  }
  function loadDailyLibrary(saved) {
    if (!saved) return dailyLibrary();
    if (saved.seedRevision >= 2) return saved;
    const original = originalDailyLibrary(),
      updated = dailyLibrary();
    const matches = (item, seed) =>
      seed &&
      Object.keys(seed).every(
        (key) => JSON.stringify(item[key]) === JSON.stringify(seed[key]),
      );
    const replacements = {
      weather: "lint-refills",
      recipes: "b1-retro",
      library: "bedside-cable",
      map: "mx-keys-mini",
    };
    const replacedFolders = new Set();
    const categories = [...saved.categories];
    const links = saved.links.map((link) => {
      const old = original.links.find((item) => item.id === link.id);
      if (!matches(link, old)) return link;
      const next = updated.links.find(
        (item) => item.id === replacements[old.id],
      );
      const folder = updated.categories.find((c) => c.id === next.categoryId);
      let target = categories.find(
        (c) => !c.parentId && c.name === folder.name,
      );
      if (!target) {
        target = folder;
        categories.push(target);
      }
      replacedFolders.add(old.categoryId);
      return { ...link, ...next, categoryId: target.id };
    });
    // Keep any original folder still in use by a link or a child folder.
    const inUse = new Set([
      ...links.map((link) => link.categoryId),
      ...categories.map((c) => c.parentId),
    ]);
    return {
      ...saved,
      seedRevision: updated.seedRevision,
      links,
      categories: categories.filter(
        (c) =>
          !replacedFolders.has(c.id) ||
          inUse.has(c.id) ||
          !matches(
            c,
            original.categories.find((old) => old.id === c.id),
          ),
      ),
    };
  }
  function read(key, fallback) {
    if (androidRecords.has(key)) return androidRecords.get(key) ?? fallback;
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function savedMode() {
    if (androidRecords.has(MODE)) return androidRecords.get(MODE) === "personal" ? "personal" : "daily";
    try {
      const value = localStorage.getItem(MODE);
      if (value === null || JSON.parse(value) === "personal") return "personal";
    } catch {
      // Keep personal content off screen when the saved preference is unreadable.
    }
    return "daily";
  }
  function loadLibrary(mode) {
    const saved = androidRecords.get(mode) ?? read(libraries[mode], null);
    if (mode === "daily") return loadDailyLibrary(saved);
    if (!saved) return { version: 2, links: sample, categories: initialCats };
    if (saved.version === 2) return saved;
    // Older links stored category names directly. Preserve them as root folders.
    const roots = new Map(
      saved.categories.map((c) => [
        c.name,
        { ...c, id: "legacy:" + c.name, parentId: "" },
      ]),
    );
    const links = saved.links.map(({ category: name, ...link }) => {
      if (name && !roots.has(name))
        roots.set(name, {
          id: "legacy:" + name,
          parentId: "",
          name,
          color: 0,
          icon: "folder",
        });
      return { ...link, categoryId: roots.get(name)?.id || "", keywords: [] };
    });
    return { version: 2, categories: [...roots.values()], links };
  }

  function indexCategories(categories) {
    const children = new Map();
    for (const node of categories) {
      if (!children.has(node.parentId)) children.set(node.parentId, []);
      children.get(node.parentId).push(node);
    }
    const ordered = [],
      byId = new Map();
    const stack = [...(children.get("") || [])].reverse();
    while (stack.length) {
      const node = stack.pop();
      const parent = byId.get(node.parentId);
      const entry = {
        ...node,
        depth: parent ? parent.depth + 1 : 0,
        path: parent ? parent.path + " › " + node.name : node.name,
      };
      ordered.push(entry);
      byId.set(node.id, entry);
      const branch = children.get(node.id) || [];
      for (let i = branch.length - 1; i >= 0; i--) stack.push(branch[i]);
    }
    return { ordered, byId, children };
  }

  let mode = savedMode();
  let db = loadLibrary(mode);
  let tree = indexCategories(db.categories);
  let collapsed = new Set();
  const noCategory = {
    id: "unassigned",
    name: "미분류",
    path: "미분류",
    color: 0,
    icon: "folder",
  };
  function belongsTo(id, filter) {
    if (!filter) return true;
    if (!id) return filter === noCategory.id;
    for (
      let node = tree.byId.get(id);
      node;
      node = tree.byId.get(node.parentId)
    ) {
      if (node.id === filter) return true;
    }
    return false;
  }
  function terms(input) {
    return [
      ...new Set(
        input
          .split(/[,，]/)
          .map((value) => value.trim().normalize("NFC"))
          .filter(Boolean),
      ),
    ];
  }
  let credential = read(LOCK, null);
  let view = "home",
    selected = null,
    search = "",
    pinnedOnly = false;
  function freshFilters(cat = "") {
    return { cat, badge: "", order: "recent" };
  }
  let homeFilters = freshFilters();
  let folderFilters = freshFilters();
  const browsing = new Map();
  const listScroll = { categories: 0, folder: 0 };
  const activeFilters = () => (view === "folder" ? folderFilters : homeFilters);
  let form = null,
    pinFlow = null,
    returnView = "home",
    sheetState = null,
    lastFocus = null,
    timer = null,
    unlocked = !credential,
    lockedBusy = false;
  let shared = null;
  const query = new URLSearchParams(location.hash.slice(1) || location.search);
  const shareText = [query.get("url"), query.get("text")]
    .filter(Boolean)
    .join(" ");
  const shareUrl = shareText.match(/https?:\/\/[^\s]+/i)?.[0];
  if (shareUrl) {
    shared = { url: shareUrl, title: query.get("title") || "" };
    history.replaceState({}, "", location.pathname);
  }
  const domain = (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  };
  const current = () => db.links.find((item) => item.id === selected);
  const category = (id) => tree.byId.get(id) || noCategory;
  const tones = (color) =>
    `--tone:${colors[color]?.[0] || colors[0][0]};--wash:${colors[color]?.[1] || colors[0][1]}`;
  const tag = (id, fullPath = false) => {
    const c = category(id);
    return `<span class="tag" style="color:var(--tone);background:var(--wash);${tones(c.color)}">${esc(fullPath ? c.path : c.name)}</span>`;
  };
  const badge = (name) => `<span class="tag neutral">${esc(name)}</span>`;
  const plainButton = (act, label, icon, cls = "iconbtn") =>
    `<button type="button" class="${cls}" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}">${ico(icon)}</button>`;
  const titleOf = (x) => x.title || domain(x.url);
  function picture(item, index = item.cover) {
    const src = item.photos?.[index];
    return src
      ? `<img alt="" draggable="false" src="${esc(src)}">`
      : `<span class="art-fallback" style="${tones(category(item.categoryId).color)}">${ico(category(item.categoryId).icon)}</span>`;
  }
  function message(msg) {
    notice.textContent = msg;
    notice.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => notice.classList.remove("show"), 2100);
  }
  async function persistRecord(key, value, legacyKey = key) {
    if (!libraryStore) {
      if (value === null) localStorage.removeItem(legacyKey);
      else localStorage.setItem(legacyKey, JSON.stringify(value));
      return;
    }
    await new Promise((resolve, reject) => {
      const transaction = libraryStore.transaction("libraries", "readwrite", { durability: "strict" });
      transaction.oncomplete = resolve;
      transaction.onabort = () => reject(transaction.error);
      transaction.objectStore("libraries").put(value, key);
    });
    // A stored null marks an explicitly removed preference, even if legacy cleanup fails.
    androidRecords.set(key, value);
    try { localStorage.removeItem(legacyKey); } catch { /* The committed value takes precedence. */ }
  }
  let savingLibrary = false;
  async function save(next) {
    if (savingLibrary || syncStoredMode()) return false;
    const targetMode = mode;
    const previousView = view;
    savingLibrary = true;
    try {
      if (libraryStore) document.getElementById("device").inert = true;
      await persistRecord(targetMode, next, libraries[targetMode]);
      if (mode !== targetMode) return false;
      if (db.categories !== next.categories)
        tree = indexCategories(next.categories);
      db = next;
      return view === previousView;
    } catch {
      message("저장하지 못했어요. 기기 저장 공간을 확인해 주세요.");
      return false;
    } finally {
      if (libraryStore) document.getElementById("device").inert = false;
      savingLibrary = false;
    }
  }
  function modeButton() {
    const daily = mode === "daily";
    const label = daily ? "일상 보기 끄기" : "위장 모드 켜기";
    return `<button type="button" data-act="toggle-mode" class="iconbtn mode-button" aria-pressed="${daily}" aria-label="${label}" title="${label}">${ico("glasses")}</button>`;
  }
  function header() {
    return `<header class="head"><button class="brand" data-act="home" aria-label="링크맨 Home"><img src="./assets/icon-192.png" alt="">Linkman<em>.</em></button><div class="head-actions">${view === "home" ? "" : plainButton("search", "링크 검색", "search")}${modeButton()}${plainButton("settings", "설정", "settings")}</div></header>`;
  }
  function nav() {
    const inCategories = view === "categories" || view === "folder";
    return `<nav class="nav" aria-label="주 메뉴"><button data-act="home" class="nav-tab ${view === "home" ? "active" : ""}" ${view === "home" ? 'aria-current="page"' : ""}>${ico("home")}Home</button><button data-act="categories" class="nav-tab ${inCategories ? "active" : ""}" ${inCategories ? 'aria-current="page"' : ""}>${ico("grid")}카테고리</button><button data-act="add" class="nav-add">${ico("plus")}링크 추가</button></nav>`;
  }
  function subhead(title, right = "") {
    return `<header class="subhead">${plainButton("back", "뒤로", "left", "back")}<h1>${title}</h1>${right || "<span></span>"}</header>`;
  }
  function rows(list, empty, emptyAction = "") {
    return list.length
      ? list
          .map(
            (item) =>
              `<article class="linkrow"><button class="row-main" data-act="detail" data-id="${esc(item.id)}"><span class="thumb">${picture(item)}</span><span class="row-copy"><strong>${esc(titleOf(item))}</strong><span class="domain">${esc(domain(item.url))}</span><span class="row-tags">${tag(item.categoryId)}${item.badges.slice(0, 2).map(badge).join("")}${item.badges.length > 2 ? badge("+" + (item.badges.length - 2)) : ""}</span></span></button><button class="more" data-act="options" data-id="${esc(item.id)}" aria-label="${esc(titleOf(item))} 더보기">${ico("more")}</button></article>`,
          )
          .join("")
      : `<div class="empty">${ico("archive")}<strong>${empty}</strong>${emptyAction}</div>`;
  }
  function listItems(filters, onlyPins = false) {
    const list = db.links.filter(
      (x) =>
        belongsTo(x.categoryId, filters.cat) &&
        (!filters.badge || x.badges.includes(filters.badge)) &&
        (!onlyPins || x.pinned),
    );
    return list.sort((a, b) =>
      filters.order === "name"
        ? titleOf(a).localeCompare(titleOf(b), "ko")
        : b.created - a.created,
    );
  }
  function filterButton(filters, inFolder = false) {
    const active =
      filters.badge || filters.order !== "recent" || (!inFolder && filters.cat);
    return `<button data-act="filters" class="filter-btn ${active ? "active" : ""}">${ico("sliders")}필터${active ? '<i aria-label="적용됨"></i>' : ""}</button>`;
  }
  function appliedFilters(filters, showCategory) {
    const labels = [];
    if (showCategory && filters.cat) labels.push(category(filters.cat).path);
    if (filters.badge) labels.push(filters.badge);
    if (!labels.length) return "";
    return `<div class="applied-filters"><span>${labels.map(esc).join(" · ")}</span><button data-act="clearfilters" aria-label="적용된 필터 해제">${ico("close")}</button></div>`;
  }
  function emptyListAction(filtered, allowAdd = true) {
    if (filtered)
      return '<button data-act="clearfilters" class="text-btn">필터 해제</button>';
    return allowAdd
      ? '<button data-act="add" class="text-btn">링크 추가</button>'
      : "";
  }
  function home() {
    return `${header()}<div class="home-search"><label class="searchbar">${ico("search")}<input type="search" id="home-query" aria-label="링크 검색" placeholder="제목, 주소, 배지, 키워드 검색" autocomplete="off" enterkeyhint="search" value="${esc(search)}"></label></div><main class="scroll"><div class="page" id="home-list">${homeList()}</div></main>${nav()}`;
  }
  function homeList() {
    if (search.trim()) {
      const matches = searchMatches();
      return `<div class="titleline search-title"><h1>검색 결과</h1><span class="count">${matches.length}</span></div><div class="rows">${rows(matches, "검색 결과가 없어요")}</div>`;
    }
    const list = listItems(homeFilters, pinnedOnly);
    const filtered = Boolean(homeFilters.cat || homeFilters.badge);
    const empty = filtered
      ? "조건에 맞는 링크가 없어요"
      : pinnedOnly
        ? "고정한 링크가 없어요"
        : "아직 저장한 링크가 없어요";
    const latestLabel = homeFilters.order === "name" ? "이름순" : "최근 추가";
    return `<div class="titleline"><h1>Home</h1>${filterButton(homeFilters)}</div>
      <div class="library-tabs" role="group" aria-label="링크 목록">
        <button data-act="recent" aria-pressed="${!pinnedOnly}">${latestLabel}${!pinnedOnly ? `<span class="count">${list.length}</span>` : ""}</button>
        <button data-act="pinned" aria-pressed="${pinnedOnly}">${ico("pin")}고정한 링크${pinnedOnly ? `<span class="count">${list.length}</span>` : ""}</button>
      </div>
      ${appliedFilters(homeFilters, true)}
      <div class="rows">${rows(list, empty, emptyListAction(filtered, !pinnedOnly))}</div>`;
  }
  function folder() {
    const node = category(folderFilters.cat);
    const folderAction =
      node.id === noCategory.id
        ? ""
        : `<button class="text-btn child-folder" data-act="newcat" data-val="${esc(node.id)}" aria-label="여기에 하위 폴더 추가">${ico("plus")}하위 폴더</button>`;
    const parent = tree.byId.get(node.parentId);
    const list = listItems(folderFilters);
    const empty = folderFilters.badge
      ? "이 배지가 붙은 링크가 없어요"
      : "아직 이 폴더에 링크가 없어요";
    return `${subhead("카테고리 상세", folderAction)}<main class="scroll"><div class="page">
      <div class="folder-heading" style="${tones(node.color)}">
        <span class="folder-symbol">${ico("folder")}</span>
        <div>${parent ? `<p class="folder-path">${esc(parent.path)}</p>` : ""}<h2>${esc(node.name)}</h2></div>
      </div>
      <div class="folder-list-head"><div class="heading-count"><h3>저장한 링크</h3><span class="count">${list.length}</span></div>${filterButton(folderFilters, true)}</div>
      ${appliedFilters(folderFilters, false)}
      <div class="rows">${rows(list, empty, emptyListAction(folderFilters.badge))}</div>
    </div></main>${nav()}`;
  }
  function categories() {
    const counts = new Map();
    for (const link of db.links) {
      const id = link.categoryId || noCategory.id;
      counts.set(id, (counts.get(id) || 0) + 1);
    }
    for (let i = tree.ordered.length - 1; i >= 0; i--) {
      const node = tree.ordered[i];
      if (node.parentId)
        counts.set(
          node.parentId,
          (counts.get(node.parentId) || 0) + (counts.get(node.id) || 0),
        );
    }
    const visibleRows = [];
    let hiddenBelow = Infinity;
    for (const node of tree.ordered) {
      if (node.depth > hiddenBelow) continue;
      const open = !collapsed.has(node.id);
      hiddenBelow = open ? Infinity : node.depth;
      const hasChildren = tree.children.has(node.id);
      const toggle = hasChildren
        ? `<button class="tree-toggle ${open ? "expanded" : ""}" aria-expanded="${open}" aria-label="${esc(node.name)} ${open ? "접기" : "펼치기"}" data-act="toggle-cat" data-val="${esc(node.id)}">${ico("right")}</button>`
        : '<span class="tree-spacer"></span>';
      visibleRows.push(`<li class="tree-row" style="--depth:${Math.min(node.depth, 4)};${tones(node.color)}">${toggle}
        <button class="tree-node" data-act="open-cat" data-val="${esc(node.id)}" aria-label="${esc(node.path)} 링크 ${counts.get(node.id) || 0}개">
          <span class="tree-icon">${ico(node.icon)}</span><strong>${esc(node.name)}</strong><span class="tree-count">${counts.get(node.id) || 0}</span>
        </button>
        <button class="tree-add" data-act="newcat" data-val="${esc(node.id)}" aria-label="${esc(node.path)} 아래에 카테고리 추가">${ico("plus")}</button>
      </li>`);
    }
    if (counts.has(noCategory.id))
      visibleRows.push(
        `<li class="tree-row unassigned"><span class="tree-spacer"></span><button class="tree-node" data-act="open-cat" data-val="${noCategory.id}"><span class="tree-icon">${ico("folder")}</span><strong>미분류</strong><span class="tree-count">${counts.get(noCategory.id)}</span></button></li>`,
      );
    return `${header()}<main class="scroll"><div class="page"><div class="titleline"><h1>카테고리</h1><button class="text-btn" data-act="newcat">${ico("plus")}새 폴더</button></div><ul class="category-tree" aria-label="카테고리 목록">${visibleRows.join("")}</ul></div></main>${nav()}`;
  }
  function detail() {
    const x = current();
    if (!x) {
      view = "home";
      return home();
    }
    return `${subhead("링크 상세", plainButton("detailmenu", "링크 메뉴", "more"))}<main class="scroll"><div class="page">${x.photos.length ? `<div class="detail-image">${picture(x)}</div>` : ""}<div class="tags">${tag(x.categoryId, true)}${x.pinned ? `<span class="tag neutral">${ico("pin")}고정</span>` : ""}</div><h2 class="detail-title">${esc(titleOf(x))}</h2><p class="detail-domain">${esc(domain(x.url))}</p>${x.badges.length ? `<section class="detail-block"><h2>배지</h2><div class="tags">${x.badges.map(badge).join("")}</div></section>` : ""}${x.keywords.length ? `<section class="detail-block"><h2>검색 키워드</h2><div class="keyword-list">${x.keywords.map((k) => `<span>#${esc(k)}</span>`).join("")}</div></section>` : ""}${x.note ? `<section class="detail-block"><h2>설명</h2><p class="note">${esc(x.note)}</p></section>` : ""}${x.photos.length > 1 ? `<section class="detail-block"><h2>사진</h2><div class="photos">${x.photos.map((src, i) => `<button class="photo" data-act="photo" data-val="${i}" aria-label="사진 ${i + 1} 크게 보기">${picture(x, i)}</button>`).join("")}</div></section>` : ""}</div></main><div class="foot-action"><a class="primary wide" style="text-decoration:none" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${ico("external")}원문 열기</a></div>`;
  }
  function searchMatches() {
    const q = search.trim().normalize("NFC").toLocaleLowerCase();
    return db.links.filter((x) =>
      [
        titleOf(x),
        x.url,
        x.note,
        category(x.categoryId).path,
        ...x.badges,
        ...x.keywords,
      ].some((v) => (v || "").normalize("NFC").toLocaleLowerCase().includes(q)),
    );
  }
  function searchPage() {
    return `${subhead("링크 검색")}<main class="scroll"><div class="page"><label class="searchbar">${ico("search")}<input type="search" id="query" aria-label="보관함 검색" value="${esc(search)}" placeholder="제목, 주소, 배지, 키워드 검색"></label><div class="rows" id="search-results">${rows(searchMatches(), "검색 결과가 없어요")}</div></div></main>`;
  }
  function settingRow(action, icon, title, sub, end) {
    return `<button class="setting" data-act="${action}">${ico(icon)}<span class="setting-text">${title}<small>${sub}</small></span><span class="setting-end">${end}</span></button>`;
  }
  const listChoices = {
    size: { small: "작게", normal: "기본", large: "크게" },
    spacing: { compact: "촘촘하게", normal: "기본", roomy: "여유롭게" },
  };
  function applyListStyle() {
    const saved = read(listStyleKey, {});
    for (const [kind, choices] of Object.entries(listChoices)) {
      const value = Object.hasOwn(choices, saved?.[kind])
        ? saved[kind]
        : "normal";
      document.documentElement.dataset[kind] = value;
      const input = app.querySelector(
        `input[data-list-style="${kind}"][value="${value}"]`,
      );
      if (input) input.checked = true;
    }
  }
  function listStyleGroup(kind, title) {
    const selected = document.documentElement.dataset[kind];
    const buttons = Object.entries(listChoices[kind]).map(
      ([value, label]) =>
        `<label><input type="radio" name="list-${kind}" data-list-style="${kind}" value="${value}" ${selected === value ? "checked" : ""}><span>${label}</span></label>`,
    );
    return `<fieldset class="list-options"><legend>${title}</legend><div>${buttons.join("")}</div></fieldset>`;
  }
  function listAppearance() {
    return `<h2 class="setting-title">링크 목록</h2>${listStyleGroup("size", "글씨 크기")}${listStyleGroup("spacing", "목록 간격")}
      <div class="list-preview" aria-label="목록 미리보기"><small>미리보기</small>
        <div class="linkrow"><div class="row-main"><span class="thumb">${ico("link")}</span>
        <span class="row-copy"><strong>주말에 가볼 카페</strong><span class="domain">example.com</span><span class="row-tags">${badge("가볼 곳")}</span></span></div></div>
      </div>`;
  }
  applyListStyle();
  function settings() {
    const daily = mode === "daily";
    const modeSetting = `<button type="button" class="setting" data-act="toggle-mode" role="switch" aria-checked="${daily}">${ico("glasses")}<span class="setting-text">일상 보기<small>다음에 앱을 열 때도 이 선택을 유지해요.</small></span><span class="setting-end"><span class="switch ${daily ? "on" : ""}"></span></span></button>`;
    return `${subhead("설정")}<main class="scroll"><div class="page"><h2 class="setting-title">홈 화면</h2>${modeSetting}${listAppearance()}<h2 class="setting-title">보안</h2>${settingRow("setpin", "lock", "앱 잠금", credential ? "앱을 열 때 인증합니다" : "4자리 비밀번호로 보관함 잠그기", `<span class="switch ${credential ? "on" : ""}" aria-label="${credential ? "켜짐" : "꺼짐"}"></span>`)}${credential ? settingRow("locknow", "shield", "지금 잠그기", "보관함을 즉시 잠급니다", ico("right")) : ""}${settingRow("biopreview", "face", "생체인증", "Face ID와 지문 인증 화면", "미리보기 " + ico("right"))}<h2 class="setting-title">저장 공간</h2><div class="setting">${ico("archive")}<span class="setting-text">이 기기의 보관함<small>링크와 첨부 사진을 이 브라우저에 저장합니다.</small></span><span class="setting-end">${db.links.length}개</span></div><h2 class="setting-title">지원</h2>${settingRow("privacy", "book", "개인정보 처리방침", "보관함 데이터와 이메일 문의", ico("right"))}</div></main>`;
  }

  /** A single location selector is shared by link editing, folder creation and filtering. */
  const ROOT_LABELS = {
    link: "미분류",
    parent: "최상위",
    filter: "전체 카테고리",
  };
  const PICKER_TITLES = {
    link: "저장할 폴더",
    parent: "상위 폴더",
    filter: "카테고리 필터",
  };
  const displayLocation = (id, target) =>
    id
      ? `보관함 › ${category(id).path}`
      : target === "link"
        ? "보관함 › 미분류"
        : target === "parent"
          ? "보관함 · 최상위"
          : "전체 카테고리";
  function locationButton(target, id) {
    const text = displayLocation(id, target);
    return `<button type="button" class="location-button" id="pick-${target}" data-act="pick-location" data-val="${target}" aria-haspopup="dialog" aria-label="${PICKER_TITLES[target]} 변경, ${esc(text)}">
    <span class="location-icon">${ico("folder")}</span><strong>${esc(text)}</strong>${ico("right")}
  </button>`;
  }
  function openLocation(target) {
    if (target === "link") syncForm();
    const previous = target === "link" ? null : sheetState;
    const id =
      target === "link"
        ? form.categoryId
        : target === "parent"
          ? previous.parentId
          : previous.cat;
    const picker = {
      type: "location",
      target,
      previous,
      selected: id,
      level: tree.byId.get(id)?.parentId || "",
      query: "",
    };
    sheet(
      PICKER_TITLES[target],
      `<label class="searchbar picker-search">${ico("search")}<input type="search" id="folder-query" aria-label="폴더 검색" placeholder="폴더 이름 검색" autocomplete="off"></label>
    <div id="folder-browser"></div>`,
      picker,
      `<button class="primary wide" data-act="accept-location">선택 완료</button>`,
    );
    updateFolderBrowser();
  }
  function updateFolderBrowser(focusId) {
    const p = sheetState,
      query = p.query.normalize("NFC").trim().toLocaleLowerCase();
    const children = (tree.children.get(p.level) || []).map((node) =>
      tree.byId.get(node.id),
    );
    const nodes = query
      ? tree.ordered.filter((x) =>
          x.path.normalize("NFC").toLocaleLowerCase().includes(query),
        )
      : children;
    const special = [];
    if (!query) {
      if (p.level)
        special.push({ id: p.level, name: "이 폴더", icon: "folder" });
      else {
        special.push({
          id: "",
          name: ROOT_LABELS[p.target],
          icon: p.target === "link" ? "folder" : "archive",
        });
        if (p.target === "filter" && db.links.some((x) => !x.categoryId))
          special.push(noCategory);
      }
    }
    function row(node, isSpecial) {
      const chosen = node.id === p.selected;
      const openChild = !isSpecial && tree.children.has(node.id);
      return `<div class="picker-row${chosen ? " chosen" : ""}">
      <button type="button" class="picker-option" data-act="select-location" data-val="${esc(node.id)}" aria-pressed="${chosen}">
        <span class="option-folder" style="${tones(node.color ?? 5)}">${ico(node.icon || "folder")}</span>
        <span class="option-label"><strong>${esc(node.name)}</strong>${query && node.parentId ? `<small>${esc(category(node.parentId).path)}</small>` : ""}</span>
        <span class="selection-indicator">${chosen ? ico("check") : ""}</span>
      </button>
      ${openChild ? `<button type="button" class="folder-next" data-act="browse-location" data-val="${esc(node.id)}" aria-label="${esc(node.path)} 하위 폴더 열기">${ico("right")}</button>` : ""}
    </div>`;
    }
    const path = p.level ? `보관함 › ${category(p.level).path}` : "보관함";
    const crumb = query
      ? `<span>검색 결과 ${nodes.length}개</span>`
      : `${p.level ? `<button class="picker-up" data-act="browse-location" data-val="${esc(category(p.level).parentId || "")}" aria-label="상위 폴더로">${ico("left")}</button>` : ""}<span>${esc(path)}</span>`;
    const body = document.getElementById("folder-browser");
    body.innerHTML = `<div class="picker-crumb">${crumb}</div><div class="picker-options">${special.map((n) => row(n, true)).join("")}${nodes.map((n) => row(n, false)).join("")}${!nodes.length && query ? '<p class="picker-empty">일치하는 폴더가 없어요.</p>' : ""}</div>`;
    const feedback = layer.querySelector(".sheet-foot .choice-summary");
    feedback.textContent = displayLocation(p.selected, p.target);
    if (focusId !== undefined) {
      const next = [
        ...body.querySelectorAll("[data-act=select-location]"),
      ].find((el) => el.dataset.val === focusId);
      (next || body.querySelector("button"))?.focus({ preventScroll: true });
    }
  }
  function finishLocation(apply) {
    const { target, selected, previous } = sheetState;
    if (target === "link") {
      dismiss();
      if (apply) {
        form.categoryId = selected;
        keepFormPosition();
      }
    } else if (target === "parent") {
      if (apply) previous.parentId = selected;
      categorySheet(previous);
    } else {
      if (apply) previous.cat = selected;
      filterSheet(previous);
    }
    document.getElementById(`pick-${target}`)?.focus({ preventScroll: true });
  }
  function closeSheet() {
    if (sheetState?.type === "location") finishLocation(false);
    else dismiss();
  }
  const normalizedLabel = (text) =>
    text.trim().normalize("NFC").toLocaleLowerCase();
  function uniqueLabels(labels) {
    const out = new Map();
    for (const s of labels) {
      const key = normalizedLabel(s);
      if (key && !out.has(key)) out.set(key, s.trim().normalize("NFC"));
    }
    return [...out.values()];
  }
  function badgeCatalog() {
    return uniqueLabels([
      ...(db.badgeNames || []),
      ...db.links.flatMap((link) => link.badges),
    ]);
  }
  function tokenList(list, action) {
    return list
      .map(
        (value) =>
          `<button type="button" class="form-token" data-act="${action}" data-val="${esc(value)}" aria-label="${esc(value)} 삭제">${esc(value)}${ico("close")}</button>`,
      )
      .join("");
  }
  function openBadges() {
    syncForm();
    const options = uniqueLabels([...badgeCatalog(), ...form.badges]);
    const picked = options.filter((name) =>
      form.badges.some(
        (value) => normalizedLabel(name) === normalizedLabel(value),
      ),
    );
    const state = { type: "badges", chosen: picked, options, query: "" };
    sheet(
      "배지 선택",
      `<label class="searchbar picker-search">${ico("search")}<input id="badge-query" type="text" maxlength="48" placeholder="배지 검색 또는 새 이름" aria-label="배지 검색 또는 새 이름" autocomplete="off"></label><div id="badge-results"></div>`,
      state,
      `<button class="primary wide" data-act="apply-badges">선택 완료</button>`,
    );
    updateBadgeResults();
  }
  function updateBadgeResults(focusName) {
    const p = sheetState,
      q = normalizedLabel(p.query);
    const matches = p.options.filter((n) => normalizedLabel(n).includes(q));
    const canCreate = q && !p.options.some((n) => normalizedLabel(n) === q);
    document.getElementById("badge-results").innerHTML =
      `<div class="badge-options">${matches
        .map((name) => {
          const on = p.chosen.includes(name);
          return `<button class="badge-option ${on ? "on" : ""}" data-act="toggle-badge" data-val="${esc(name)}" aria-pressed="${on}">${ico(on ? "check" : "plus")}${esc(name)}</button>`;
        })
        .join("")}</div>
  ${canCreate ? `<button class="create-badge" data-act="create-badge">${ico("plus")}<span>‘${esc(p.query.trim())}’ 배지 만들기</span></button>` : !p.options.length ? '<p class="picker-empty">새 배지 이름을 입력해 주세요.</p>' : ""}`;
    layer.querySelector(".sheet-foot .primary").textContent = p.chosen.length
      ? `배지 ${p.chosen.length}개 적용`
      : "선택 완료";
    if (focusName !== undefined)
      [...layer.querySelectorAll("[data-act=toggle-badge]")]
        .find((el) => el.dataset.val === focusName)
        ?.focus({ preventScroll: true });
  }
  function createBadge() {
    const p = sheetState,
      value = p.query.trim().normalize("NFC");
    if (!value) return;
    const name =
      p.options.find((n) => normalizedLabel(n) === normalizedLabel(value)) ||
      value;
    if (!p.options.includes(name)) p.options.push(name);
    if (!p.chosen.includes(name)) p.chosen.push(name);
    p.query = "";
    document.getElementById("badge-query").value = "";
    updateBadgeResults();
    document.getElementById("badge-query").focus({ preventScroll: true });
  }
  function commitKeywords() {
    syncForm();
    const next = terms(form.keywordDraft);
    if (!next.length) return;
    form.keywords = uniqueLabels([...form.keywords, ...next]);
    form.keywordDraft = "";
    keepFormPosition();
    document.getElementById("keyword-entry").focus({ preventScroll: true });
  }

  function formScreen() {
    const f = form;
    const photos = f.photos
      .map(
        (src, i) =>
          `<button type="button" data-act="cover" data-val="${i}" aria-label="사진 ${i + 1}을 대표 사진으로" aria-pressed="${i === f.cover}" class="photo ${i === f.cover ? "chosen" : ""}"><img src="${esc(src)}" alt=""></button>`,
      )
      .join("");
    return `${subhead(f.id ? "링크 편집" : "링크 추가")}
  <main class="scroll"><form id="editor" class="page editor-page" novalidate>
    <label class="field"><span>링크 주소 <small class="required-label">필수</small></span><input name="url" type="url" inputmode="url" autocomplete="url" autocapitalize="none" placeholder="https://example.com" value="${esc(f.url)}" required></label>
    <label class="field"><span>제목</span><input name="title" maxlength="160" placeholder="기억하기 쉬운 이름" value="${esc(f.title)}"></label>
    <div class="editor-rule"></div>
    <div class="field"><div class="field-top"><span class="field-label">저장 위치</span><button type="button" class="text-btn" data-act="newcat">${ico("plus")}새 폴더</button></div>${locationButton("link", f.categoryId)}</div>
    <div class="field"><span class="field-label">배지</span><div class="token-list">
      ${tokenList(f.badges, "remove-badge")}<button type="button" id="badge-selector" class="add-token" data-act="pick-badges" aria-haspopup="dialog">${ico("plus")}배지 선택</button>
    </div></div>
    <div class="field"><label class="field-label" for="keyword-entry">검색 키워드</label>
      ${f.keywords.length ? `<div class="token-list keywords">${tokenList(f.keywords, "remove-keyword")}</div>` : ""}
      <div class="token-entry"><input id="keyword-entry" name="keywords" maxlength="400" placeholder="나중에 검색할 단어" value="${esc(f.keywordDraft)}" enterkeyhint="done"><button type="button" data-act="add-keyword">추가</button></div>
    </div>
    <div class="editor-rule"></div>
    <label class="field"><span>설명</span><textarea name="note" placeholder="이 링크를 저장한 이유" maxlength="4000">${esc(f.note)}</textarea></label>
    <div class="field"><div class="field-top"><span class="field-label">사진</span>${f.photos.length ? '<button type="button" class="text-btn" data-act="removephoto">대표 사진 삭제</button>' : ""}</div>
      ${photos ? `<div class="photos">${photos}</div>` : ""}
      <label class="upload">${ico("image")}사진 추가<input type="file" name="photos" accept="image/*" multiple></label>
    </div><p role="alert" id="form-error" class="error"></p></form></main>
    <div class="foot-action"><button type="submit" form="editor" class="primary wide" ${addingPhotos ? "disabled" : ""}>${addingPhotos ? "사진 준비 중…" : "링크 저장"}</button></div>`;
  }
  function categorySheet(draft) {
    const names = ["보라", "주황", "초록", "파랑", "분홍", "노랑"];
    sheet(
      "새 카테고리",
      `<form id="cat-form" novalidate>
    <label class="field"><span>폴더 이름</span><input id="cat-name" maxlength="24" placeholder="예: 읽고 싶은 글" value="${esc(draft.name)}" required></label>
    <div class="field"><span class="field-label">상위 폴더</span>${locationButton("parent", draft.parentId)}</div>
    <div class="field"><span class="field-label">폴더 색상</span><div class="color-choices">${colors.map(([tone, wash], i) => `<button type="button" data-act="catcolor" data-val="${i}" style="color:${tone};background:${wash}" class="swatch ${i === draft.color ? "on" : ""}" aria-pressed="${i === draft.color}" aria-label="${names[i]}">${i === draft.color ? ico("check") : ""}</button>`).join("")}</div></div>
    <p class="error" id="cat-error" role="alert"></p>
    </form>`,
      draft,
      `<div class="create-preview"><span>생성될 위치</span><strong id="next-folder-path">${esc(newFolderPath(draft))}</strong></div><button class="primary wide" type="submit" form="cat-form">폴더 만들기</button>`,
    );
  }
  function newFolderPath(draft) {
    const parent = draft.parentId ? ` › ${category(draft.parentId).path}` : "";
    return `보관함${parent} › ${draft.name.trim() || "새 폴더"}`;
  }

  function beginEdit(x, values = {}) {
    addingPhotos = false;
    returnView = view;
    form = x
      ? {
          ...x,
          photos: [...x.photos],
          badges: [...x.badges],
          keywords: [...x.keywords],
          keywordDraft: "",
        }
      : {
          id: null,
          title: "",
          url: "",
          categoryId:
            view === "folder" && tree.byId.has(folderFilters.cat)
              ? folderFilters.cat
              : "",
          photos: [],
          cover: 0,
          badges: [],
          keywords: [],
          keywordDraft: "",
          note: "",
          ...values,
        };
    go("form");
  }
  function syncForm() {
    const f = document.getElementById("editor");
    if (!f) return;
    for (const key of ["url", "title", "note"])
      form[key] = f.elements[key].value;
    form.keywordDraft = f.elements.keywords.value;
  }
  function keepFormPosition() {
    const old = app.querySelector(".scroll")?.scrollTop || 0;
    render();
    app.querySelector(".scroll").scrollTop = old;
  }
  function validUrl(text) {
    try {
      const raw = text.trim();
      if (!raw || /\s/.test(raw)) return null;
      const u = new URL(
        /^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`,
      );
      return ["https:", "http:"].includes(u.protocol) &&
        u.hostname &&
        (u.hostname.includes(".") || u.hostname === "localhost")
        ? u.href
        : null;
    } catch {
      return null;
    }
  }
  function formError(text) {
    const e = document.getElementById("form-error");
    if (e) {
      e.textContent = text;
      e.scrollIntoView({ block: "nearest" });
    } else message(text);
  }
  async function persistForm() {
    syncForm();
    const url = validUrl(form.url);
    if (!url) {
      formError("열 수 있는 웹 주소를 입력해 주세요.");
      return;
    }
    const old = db.links.find((x) => x.id === form.id);
    const item = {
      id: old?.id || crypto.randomUUID(),
      created: old?.created || Date.now(),
      pinned: old?.pinned || false,
      url,
      title: form.title.trim() || domain(url),
      categoryId: form.categoryId,
      badges: [...form.badges],
      keywords: uniqueLabels([...form.keywords, ...terms(form.keywordDraft)]),
      note: form.note.trim(),
      photos: form.photos,
      cover: form.cover,
    };
    if (
      !(await save({
        ...db,
        badgeNames: uniqueLabels([...badgeCatalog(), ...item.badges]),
        links: old
          ? db.links.map((x) => (x.id === item.id ? item : x))
          : [item, ...db.links],
      }))
    )
      return;
    form = null;
    selected = item.id;
    if (returnView === "folder") {
      if (!old) {
        folderFilters = freshFilters(item.categoryId || noCategory.id);
        listScroll.folder = 0;
      }
      go("folder");
    } else if (old && returnView === "detail") {
      go("detail");
    } else {
      homeFilters = freshFilters();
      pinnedOnly = false;
      search = "";
      go("home");
    }
    message("링크를 저장했어요");
  }
  async function resizePhoto(file) {
    if (!file.type.startsWith("image/")) throw Error();
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const factor = Math.min(1, 1000 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * factor));
      canvas.height = Math.max(1, Math.round(img.height * factor));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.78);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  function sheet(title, body, state, footer = "") {
    const opening = !layer.childElementCount;
    lastFocus = layer.childElementCount ? lastFocus : document.activeElement;
    sheetState = state;
    app.inert = true;
    layer.innerHTML = `<button class="scrim" tabindex="-1" data-act="dismiss" aria-label="닫기"></button><section class="sheet ${opening ? "sheet-enter" : ""}" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="sheet-head"><h2 id="sheet-title">${esc(title)}</h2>${plainButton("dismiss", "닫기", "close")}</div><div class="sheet-body">${body}</div>${footer ? `<div class="sheet-foot">${state.type === "location" ? '<span class="choice-summary" aria-live="polite"></span>' : ""}${footer}</div>` : ""}</section>`;
    layer.querySelector(".sheet-head button").focus({ preventScroll: true });
  }
  function dismiss() {
    layer.innerHTML = "";
    sheetState = null;
    app.inert = false;
    if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
  function menuRow(act, label, icon, cls = "") {
    return `<button class="menu-item ${cls}" data-act="${act}">${ico(icon)}${label}</button>`;
  }
  function options(id) {
    const x = db.links.find((it) => it.id === id);
    if (!x) return;
    selected = id;
    sheet(
      "링크 관리",
      `${menuRow("togglepin", x.pinned ? "고정 해제" : "링크 고정", "pin")}${menuRow("edit", "링크 편집", "edit")}${menuRow("deleteask", "링크 삭제", "trash", "danger")}`,
      { type: "options" },
    );
  }
  function filterSheet(draft = { ...activeFilters(), type: "filters" }) {
    const inFolder = view === "folder";
    const availableLinks = inFolder
      ? db.links.filter((x) => belongsTo(x.categoryId, folderFilters.cat))
      : db.links;
    const allBadges = [...new Set(availableLinks.flatMap((x) => x.badges))];
    const choice = (part, values, selected) =>
      values
        .map(
          ([value, label]) =>
            `<button class="chip ${value === selected ? "on" : ""}" aria-pressed="${value === selected}" data-act="choice" data-part="${part}" data-val="${esc(value)}">${esc(label)}</button>`,
        )
        .join("");
    const group = (title, content) =>
      `<section class="filter-group"><h3>${title}</h3><div class="choices">${content}</div></section>`;
    sheet(
      "필터",
      (inFolder
        ? ""
        : `<div class="field"><span class="field-label">카테고리</span>${locationButton("filter", draft.cat)}</div>`) +
        group(
          "배지",
          choice(
            "badge",
            [["", "전체"], ...allBadges.map((x) => [x, x])],
            draft.badge,
          ),
        ) +
        group(
          "정렬",
          choice(
            "order",
            [
              ["recent", "최근 저장순"],
              ["name", "이름순"],
            ],
            draft.order,
          ),
        ) +
        '<div class="actions"><button class="secondary" data-act="resetdraft">초기화</button><button class="primary" data-act="applyfilters">적용하기</button></div>',
      draft,
    );
  }
  async function addCategory() {
    const name = sheetState.name.trim().normalize("NFC");
    const parentId = sheetState.parentId;
    if (
      !name ||
      (!parentId && name === "미분류") ||
      db.categories.some((c) => c.parentId === parentId && c.name === name)
    ) {
      document.getElementById("cat-error").textContent = !name
        ? "폴더 이름을 입력해 주세요."
        : "이 위치에 이미 있는 이름이에요. 다른 이름을 입력해 주세요.";
      document.getElementById("cat-name").focus();
      return;
    }
    const node = {
      id: crypto.randomUUID(),
      parentId,
      name,
      color: sheetState.color,
      icon: "folder",
    };
    if (!(await save({ ...db, categories: [...db.categories, node] }))) return;
    for (
      let parent = tree.byId.get(parentId);
      parent;
      parent = tree.byId.get(parent.parentId)
    )
      collapsed.delete(parent.id);
    dismiss();
    if (view === "form") {
      form.categoryId = node.id;
      keepFormPosition();
      document.getElementById("pick-link")?.focus({ preventScroll: true });
    } else if (view === "folder") {
      folderFilters = freshFilters(node.id);
      listScroll.folder = 0;
      render();
    } else {
      render();
      app
        .querySelector(`[data-act="open-cat"][data-val="${node.id}"]`)
        ?.focus();
    }
    message("카테고리를 추가했어요");
  }
  function bioPreview() {
    sheet(
      "생체인증 미리보기",
      `<div class="bio-sample">${ico("face")}<h3>생체인증으로 열기</h3><p class="hint">모바일 앱에서는 기기에 등록된 얼굴이나 지문으로 인증합니다. 웹 시안에서는 PIN으로 열 수 있어요.</p></div><button class="primary wide" data-act="dismiss">확인</button>`,
      { type: "bio" },
    );
  }
  const binToHex = (buffer) =>
    Array.from(new Uint8Array(buffer), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join("");
  async function pinDigest(code, salt) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(code),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    return binToHex(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: enc.encode(salt),
          iterations: 180000,
          hash: "SHA-256",
        },
        key,
        256,
      ),
    );
  }
  function newPin(mode) {
    pinFlow = { mode, value: "", first: "", error: "" };
    go("pin");
  }
  function pinScreen() {
    const p = pinFlow;
    const label = {
      setup: "비밀번호 설정",
      confirm: "비밀번호 확인",
      disable: "앱 잠금 해제",
      personal: "내 보관함 열기",
      unlock: "보관함 잠금",
    }[p.mode];
    const hint = {
      setup: "사용할 숫자 4자리를 입력해 주세요.",
      confirm: "같은 비밀번호를 한 번 더 입력해 주세요.",
      disable: "잠금을 끄려면 현재 비밀번호를 입력해 주세요.",
      personal: "내 공간으로 돌아가려면 비밀번호를 입력해 주세요.",
      unlock: "4자리 비밀번호를 입력해 주세요.",
    }[p.mode];
    return `${p.mode === "unlock" ? "" : subhead("앱 잠금")}<main class="lockscreen"><img class="mark" src="./assets/icon-192.png" alt="링크맨"><h1>${label}</h1><p class="hint">${hint}</p><div class="pin-dots" aria-label="${p.value.length}자리 입력">${[0, 1, 2, 3].map((i) => `<i class="${i < p.value.length ? "full" : ""}"></i>`).join("")}</div><div class="keypad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "bio", "0", "del"].map((n) => (n === "bio" ? (p.mode === "unlock" ? plainButton("biopreview", "생체인증 미리보기", "face", "bio") : "<span></span>") : n === "del" ? plainButton("delpin", "한 자리 지우기", "backspace", "") : `<button data-act="digit" data-val="${n}">${n}</button>`)).join("")}</div><p class="error" role="alert">${esc(p.error)}</p></main>`;
  }
  async function digit(n) {
    const p = pinFlow;
    if (!p || lockedBusy || p.value.length >= 4) return;
    p.error = "";
    p.value += n;
    render();
    if (p.value.length !== 4) return;
    const code = p.value;
    p.value = "";
    lockedBusy = true;
    try {
      if (p.mode === "setup") {
        p.first = code;
        p.mode = "confirm";
      } else if (p.mode === "confirm") {
        if (code !== p.first) {
          p.first = "";
          p.mode = "setup";
          p.error = "두 비밀번호가 달라요. 다시 설정해 주세요.";
        } else {
          const salt = binToHex(crypto.getRandomValues(new Uint8Array(16)));
          const next = { salt, hash: await pinDigest(code, salt) };
          if (pinFlow !== p) return;
          await persistRecord(LOCK, next);
          credential = next;
          pinFlow = null;
          go("settings");
          message("앱 잠금을 켰어요");
          return;
        }
      } else {
        const currentCredential = credential;
        const hash = await pinDigest(code, currentCredential.salt);
        if (pinFlow !== p || credential !== currentCredential) return;
        if (hash !== currentCredential.hash) {
          p.error = "비밀번호가 맞지 않아요.";
        } else if (p.mode === "personal") {
          if (!(await persistMode("personal"))) go("home");
          return;
        } else if (p.mode === "disable") {
          await persistRecord(LOCK, null);
          credential = null;
          pinFlow = null;
          go("settings");
          message("앱 잠금을 껐어요");
          return;
        } else {
          unlocked = true;
          pinFlow = null;
          enterLibrary();
          return;
        }
      }
    } catch {
      p.error = "이 브라우저에서 잠금을 처리할 수 없어요.";
    } finally {
      lockedBusy = false;
    }
    render();
  }
  function enterLibrary() {
    if (shared) {
      const payload = shared;
      shared = null;
      view = "home";
      beginEdit(null, payload);
    } else go("home");
  }

  let detailOrigin = "home",
    settingsOrigin = "home",
    searchOrigin = "home",
    addingPhotos = false;
  function activateMode(next) {
    browsing.set(mode, { homeFilters, pinnedOnly, collapsed });
    mode = next;
    db = loadLibrary(mode);
    tree = indexCategories(db.categories);
    const previous = browsing.get(mode);
    homeFilters = previous?.homeFilters ?? freshFilters();
    pinnedOnly = previous?.pinnedOnly ?? false;
    collapsed = previous?.collapsed ?? new Set();
    folderFilters = freshFilters();
    listScroll.categories = listScroll.folder = 0;
    returnView = detailOrigin = settingsOrigin = searchOrigin = "home";
    form = pinFlow = selected = shared = null;
    addingPhotos = false;
    search = "";
    clearTimeout(timer);
    notice.textContent = "";
    notice.classList.remove("show");
    dismiss();
    view = "home";
    render();
  }
  function syncStoredMode() {
    const next = savedMode();
    if (next === mode) return false;
    if (next === "personal" && credential) unlocked = false;
    activateMode(next);
    return true;
  }
  async function persistMode(next) {
    try {
      await persistRecord(MODE, next);
    } catch {
      message("보기 설정을 저장하지 못했어요. 저장 공간을 확인해 주세요.");
      return false;
    }
    activateMode(next);
    app.querySelector(".mode-button")?.focus({ preventScroll: true });
    return true;
  }
  function toggleMode() {
    if (syncStoredMode()) return;
    if (mode === "daily" && credential) newPin("personal");
    else persistMode(mode === "daily" ? "personal" : "daily");
  }
  function go(next) {
    if (layer.childElementCount) dismiss();
    if (Object.hasOwn(listScroll, view))
      listScroll[view] = app.querySelector(".scroll")?.scrollTop || 0;
    const changed = view !== next;
    view = next;
    render();
    if (changed && view !== "pin")
      app.querySelector("main")?.classList.add("page-enter");
    if (Object.hasOwn(listScroll, view))
      app.querySelector(".scroll").scrollTop = listScroll[view];
  }
  function render() {
    if (!unlocked && view !== "pin") {
      view = "pin";
      pinFlow = { mode: "unlock", value: "", first: "", error: "" };
    }
    const makers = {
      home,
      categories,
      folder,
      detail,
      form: formScreen,
      search: searchPage,
      settings,
      pin: pinScreen,
    };
    app.innerHTML = (makers[view] || home)();
    document.title = `링크맨 · ${{ home: "Home", categories: "카테고리", folder: category(folderFilters.cat).name + " · 카테고리", detail: "링크 상세", form: form?.id ? "링크 편집" : "링크 추가", search: "링크 검색", settings: "설정", pin: "앱 잠금" }[view]}`;
  }
  function back() {
    if (layer.childElementCount) {
      closeSheet();
      return;
    }
    if (view === "pin") {
      if (unlocked && !lockedBusy) {
        const target = pinFlow.mode === "personal" ? "home" : "settings";
        pinFlow = null;
        go(target);
      }
      return;
    }
    if (view === "form") {
      form = null;
      go(returnView);
    } else if (view === "folder") go("categories");
    else if (view === "detail") go(detailOrigin);
    else if (view === "settings") go(settingsOrigin);
    else if (view === "search") go(searchOrigin);
    else go("home");
  }
  function lockNow() {
    if (!credential) return;
    unlocked = false;
    form = null;
    search = "";
    selected = null;
    newPin("unlock");
  }
  async function handleAction(el) {
    const a = el.dataset.act,
      v = el.dataset.val;
    switch (a) {
      case "toggle-mode":
        toggleMode();
        break;
      case "home":
        search = "";
        homeFilters = freshFilters();
        pinnedOnly = false;
        go("home");
        break;
      case "categories":
        search = "";
        go("categories");
        break;
      case "settings":
        settingsOrigin = view;
        go("settings");
        break;
      case "search":
        searchOrigin = view;
        search = "";
        go("search");
        document.getElementById("query").focus();
        break;
      case "recent":
      case "pinned":
        pinnedOnly = a === "pinned";
        render();
        break;
      case "toggle-cat": {
        if (collapsed.has(v)) collapsed.delete(v);
        else collapsed.add(v);
        const previous = app.querySelector(".scroll").scrollTop;
        render();
        app.querySelector(".scroll").scrollTop = previous;
        Array.from(app.querySelectorAll('[data-act="toggle-cat"]'))
          .find((button) => button.dataset.val === v)
          ?.focus({ preventScroll: true });
        break;
      }
      case "open-cat":
        folderFilters = freshFilters(v);
        listScroll.folder = 0;
        go("folder");
        break;
      case "filters":
        filterSheet();
        break;
      case "choice":
        filterSheet({ ...sheetState, [el.dataset.part]: v });
        [...layer.querySelectorAll("[data-act=choice]")]
          .find(
            (button) =>
              button.dataset.part === el.dataset.part &&
              button.dataset.val === v,
          )
          ?.focus({ preventScroll: true });
        break;
      case "resetdraft":
        filterSheet({
          ...freshFilters(view === "folder" ? folderFilters.cat : ""),
          type: "filters",
        });
        break;
      case "applyfilters":
        Object.assign(activeFilters(), {
          cat: sheetState.cat,
          badge: sheetState.badge,
          order: sheetState.order,
        });
        dismiss();
        render();
        break;
      case "clearfilters":
        if (view === "folder") folderFilters = freshFilters(folderFilters.cat);
        else homeFilters = freshFilters();
        render();
        break;
      case "detail":
        detailOrigin = view;
        selected = el.dataset.id;
        go("detail");
        break;
      case "options":
        options(el.dataset.id);
        break;
      case "detailmenu":
        options(selected);
        break;
      case "dismiss":
        closeSheet();
        break;
      case "back":
        back();
        break;
      case "add":
        beginEdit(null);
        break;
      case "edit":
        dismiss();
        beginEdit(current());
        break;
      case "togglepin": {
        const x = current();
        if (
          await save({
            ...db,
            links: db.links.map((it) =>
              it.id === x.id ? { ...it, pinned: !it.pinned } : it,
            ),
          })
        ) {
          dismiss();
          render();
          message(x.pinned ? "고정을 해제했어요" : "링크를 고정했어요");
        }
        break;
      }
      case "deleteask":
        sheet(
          "링크를 삭제할까요?",
          `<p class="hint">‘${esc(titleOf(current()))}’ 링크와 첨부한 사진이 이 기기의 보관함에서 삭제됩니다.</p><div class="actions"><button class="secondary" data-act="dismiss">취소</button><button class="danger-btn" data-act="deleteitem">삭제</button></div>`,
          { type: "delete" },
        );
        break;
      case "deleteitem":
        if (await save({ ...db, links: db.links.filter((x) => x.id !== selected) })) {
          dismiss();
          selected = null;
          go(view === "detail" ? detailOrigin : view);
          message("링크를 삭제했어요");
        }
        break;
      case "cover":
        syncForm();
        form.cover = Number(v);
        keepFormPosition();
        break;
      case "removephoto":
        syncForm();
        form.photos.splice(form.cover, 1);
        form.cover = 0;
        keepFormPosition();
        break;
      case "photo":
        sheet(
          "첨부 사진",
          `<img class="photo-large" alt="첨부 사진 ${Number(v) + 1}" src="${esc(current().photos[Number(v)])}">`,
          { type: "photo" },
        );
        break;
      case "pick-location":
        openLocation(v);
        break;
      case "select-location":
        sheetState.selected = v;
        updateFolderBrowser(v);
        break;
      case "browse-location":
        sheetState.level = v;
        sheetState.selected = v;
        sheetState.query = "";
        document.getElementById("folder-query").value = "";
        updateFolderBrowser(v);
        break;
      case "accept-location":
        finishLocation(true);
        break;
      case "pick-badges":
        openBadges();
        break;
      case "toggle-badge": {
        const chosen = sheetState.chosen;
        sheetState.chosen = chosen.includes(v)
          ? chosen.filter((n) => n !== v)
          : [...chosen, v];
        updateBadgeResults(v);
        break;
      }
      case "create-badge":
        createBadge();
        break;
      case "apply-badges":
        form.badges = [...sheetState.chosen];
        dismiss();
        keepFormPosition();
        document
          .getElementById("badge-selector")
          .focus({ preventScroll: true });
        break;
      case "remove-badge":
      case "remove-keyword": {
        syncForm();
        const kind = a === "remove-badge" ? "badges" : "keywords";
        form[kind] = form[kind].filter((n) => n !== v);
        keepFormPosition();
        document
          .getElementById(
            kind === "badges" ? "badge-selector" : "keyword-entry",
          )
          .focus({ preventScroll: true });
        break;
      }
      case "add-keyword":
        commitKeywords();
        break;
      case "newcat": {
        if (view === "form") syncForm();
        const parentId = v || (view === "form" ? form.categoryId : "");
        categorySheet({
          type: "newcat",
          parentId,
          name: "",
          color: tree.byId.get(parentId)?.color ?? 0,
        });
        break;
      }
      case "catcolor":
        sheetState.color = Number(v);
        for (const button of layer.querySelectorAll(".swatch")) {
          const on = Number(button.dataset.val) === sheetState.color;
          button.classList.toggle("on", on);
          button.setAttribute("aria-pressed", String(on));
          button.innerHTML = on ? ico("check") : "";
        }
        break;
      case "setpin":
        newPin(credential ? "disable" : "setup");
        break;
      case "locknow":
        lockNow();
        break;
      case "privacy":
        sheet("개인정보 처리방침", '<iframe class="policy-frame" src="./privacy.html" title="링크맨 개인정보 처리방침과 문의 이메일"></iframe>', { type: "privacy" });
        break;
      case "biopreview":
        bioPreview();
        break;
      case "digit":
        void digit(v);
        break;
      case "delpin":
        if (pinFlow && !lockedBusy) {
          pinFlow.value = pinFlow.value.slice(0, -1);
          render();
        }
        break;
    }
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (el) handleAction(el);
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "cat-name") {
      sheetState.name = e.target.value;
      document.getElementById("next-folder-path").textContent =
        newFolderPath(sheetState);
    }
    if (e.target.id === "folder-query") {
      sheetState.query = e.target.value;
      updateFolderBrowser();
    }
    if (e.target.id === "badge-query") {
      sheetState.query = e.target.value;
      updateBadgeResults();
    }
    if (e.target.id === "home-query") {
      search = e.target.value;
      document.getElementById("home-list").innerHTML = homeList();
      app.querySelector(".scroll").scrollTop = 0;
    }
    if (e.target.id === "query") {
      search = e.target.value;
      document.getElementById("search-results").innerHTML = rows(
        searchMatches(),
        "검색 결과가 없어요",
      );
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "editor" && !addingPhotos) persistForm();
    if (e.target.id === "cat-form") addCategory();
  });
  document.addEventListener("change", async (e) => {
    const kind = e.target.dataset.listStyle;
    if (Object.hasOwn(listChoices, kind)) {
      const value = e.target.value;
      if (!Object.hasOwn(listChoices[kind], value)) return;
      try {
        const next = {
          size: app.querySelector('[name="list-size"]:checked').value,
          spacing: app.querySelector('[name="list-spacing"]:checked').value,
        };
        await persistRecord(listStyleKey, next);
      } catch {
        message("목록 설정을 저장하지 못했어요.");
      }
      applyListStyle();
      return;
    }
    if (e.target.name !== "photos" || !form) return;
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    syncForm();
    const target = form;
    addingPhotos = true;
    const saveBtn = app.querySelector('[form="editor"]');
    if (saveBtn) saveBtn.disabled = true;
    try {
      const photos = [];
      for (const file of files) photos.push(await resizePhoto(file));
      if (form === target) {
        syncForm();
        form.photos.push(...photos);
        keepFormPosition();
      }
    } catch {
      if (form === target)
        formError("이 사진을 읽을 수 없어요. 다른 이미지로 시도해 주세요.");
    } finally {
      if (form === target) {
        addingPhotos = false;
        const currentSave = app.querySelector('[form="editor"]');
        if (currentSave) {
          currentSave.disabled = false;
          currentSave.textContent = "링크 저장";
        }
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter" && e.target.id === "home-query") {
      e.preventDefault();
      e.target.blur();
      return;
    }
    if (e.key === "Enter" && e.target.id === "keyword-entry") {
      e.preventDefault();
      commitKeywords();
      return;
    }
    if (e.key === "Enter" && e.target.id === "badge-query") {
      e.preventDefault();
      createBadge();
      return;
    }
    if (e.key === "Escape") {
      if (layer.childElementCount || !["home", "categories"].includes(view)) {
        e.preventDefault();
        back();
      }
      return;
    }
    if (layer.childElementCount && e.key === "Tab") {
      const els = [
        ...layer.querySelectorAll(
          ".sheet button:not(:disabled),.sheet input,.sheet select,.sheet textarea",
        ),
      ];
      if (
        els.length &&
        ((e.shiftKey && document.activeElement === els[0]) ||
          (!e.shiftKey && document.activeElement === els.at(-1)))
      ) {
        e.preventDefault();
        els[e.shiftKey ? els.length - 1 : 0].focus();
      }
      return;
    }
    if (view !== "pin" || layer.childElementCount || lockedBusy) return;
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      void digit(e.key);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      pinFlow.value = pinFlow.value.slice(0, -1);
      render();
    }
  });
  if (window.visualViewport) {
    const updateViewport = () => {
      if (window.visualViewport.scale === 1)
        document.documentElement.style.setProperty(
          "--visible-height",
          window.visualViewport.height + "px",
        );
    };
    window.visualViewport.addEventListener("resize", updateViewport);
    updateViewport();
  }
  window.addEventListener("pageshow", (e) => {
    syncStoredMode();
    if (e.persisted && credential) lockNow();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncStoredMode();
  });
  window.addEventListener("storage", (e) => {
    if (e.storageArea !== localStorage) return;
    if (e.key === listStyleKey || e.key === null) applyListStyle();
    if (e.key === LOCK || e.key === null) {
      credential = read(LOCK, null);
      if (credential) lockNow();
      else if (view === "pin") {
        unlocked = true;
        pinFlow = null;
        enterLibrary();
      }
    }
    if (e.key === MODE || e.key === null) syncStoredMode();
  });
  if (
    "serviceWorker" in navigator &&
    location.protocol !== "file:" &&
    !window.Capacitor?.isNativePlatform?.()
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  setTimeout(() => (credential ? newPin("unlock") : enterLibrary()), 390);
})();
