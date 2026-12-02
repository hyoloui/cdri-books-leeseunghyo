// 가이드 페이지 목록: 새 가이드는 여기에 한 줄 추가 (페이지 전환 팝오버의 유일한 출처)
// group: 사용자에게 보이는 화면 묶음 이름(이 앱은 헤더 탭 두 개뿐이라 하나로 묶는다), icon: 아이콘 클래스(이 앱은 메뉴 아이콘이 없어 비운다)
const GUIDE_PAGES = [
  { group: 'CERTICOS BOOKS', icon: '', file: 'search.html', name: '도서 검색', route: '/' },
  { group: 'CERTICOS BOOKS', icon: '', file: 'wishlist.html', name: '내가 찜한 책', route: '/wishlist' },
];

// 헤더 페이지 전환: 현재 페이지 + 그룹·검색 팝오버
(function () {
  const nav = document.getElementById('page-switch');
  if (!nav) return;
  const current = location.pathname.split('/').pop() || 'index.html';

  nav.innerHTML = `
    <button type="button" class="ps-trigger" aria-haspopup="dialog" aria-expanded="false">
      전체 페이지 <b>${GUIDE_PAGES.length}</b> <span aria-hidden="true">▾</span>
    </button>
    <div class="ps-panel" role="dialog" aria-label="페이지 가이드 목록" hidden>
      <input class="ps-search" type="search" placeholder="페이지 이름 또는 경로 검색" aria-label="페이지 검색" />
      <div class="ps-list"></div>
    </div>`;

  const trigger = nav.querySelector('.ps-trigger');
  const panel = nav.querySelector('.ps-panel');
  const search = nav.querySelector('.ps-search');
  const list = nav.querySelector('.ps-list');

  function render(query) {
    const q = query.trim().toLowerCase();
    const hits = GUIDE_PAGES.filter((p) => !q || `${p.name} ${p.route}`.toLowerCase().includes(q));
    const groups = [...new Set(hits.map((p) => p.group))];
    list.innerHTML = groups.length
      ? groups
          .map(
            (g) => `<p class="ps-group">${g}</p>` +
              hits
                .filter((p) => p.group === g)
                .map(
                  (p) => `<a class="ps-item" href="${p.file}"${p.file === current ? ' aria-current="page"' : ''}>
                    ${p.icon ? `<span class="ps-icon"><i class="${p.icon}" aria-hidden="true"></i></span>` : ''}<span class="ps-name">${p.name}</span><code>${p.route}</code></a>`
                )
                .join('')
          )
          .join('')
      : '<p class="ps-empty">검색 결과가 없어요.</p>';
  }

  function setOpen(open) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      search.value = '';
      render('');
      search.focus();
    }
  }

  trigger.addEventListener('click', () => setOpen(panel.hidden));
  search.addEventListener('input', () => render(search.value));
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') list.querySelector('.ps-item')?.click(); // 첫 결과로 이동
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) setOpen(false);
  });
})();

// 탭 & 뷰 전환 + 화면 스냅샷 번호 ↔ 주요 포인트 매핑
(function () {
  function loadVisibleFrames(container) {
    if (!container) return;
    const frames = [...container.querySelectorAll('iframe[data-src]')];
    frames.forEach((frame) => {
      if (!frame.closest('[hidden]') && !frame.src) {
        // 다이어그램 뷰어의 카드 영역(reader-rail)을 다이어그램 오른쪽에 배치. 같은 origin이라 localStorage 공유
        try {
          localStorage.setItem('archify-rail-placement', 'right');
          localStorage.setItem('archify-rail-collapsed', '0'); // 폭이 빠듯해도 접지 않고 펼침
        } catch {}
        frame.src = frame.dataset.src;
      }
    });
  }

  // 1. 도메인 탭(좌측) + 뷰 모드 캡슐 스위처(우측) 구조 (다중 탭 복합 페이지)
  const domainTabs = [...document.querySelectorAll('[data-domain]')];
  const viewBtns = [...document.querySelectorAll('[data-view]')];
  const domainPanels = [...document.querySelectorAll('[data-domain-panel]')];

  if (domainTabs.length && viewBtns.length) {
    let curDomain = domainTabs.find((t) => t.getAttribute('aria-selected') === 'true')?.dataset.domain || domainTabs[0].dataset.domain;
    let curView = viewBtns.find((b) => b.classList.contains('active'))?.dataset.view || 'intro';

    const hash = location.hash.slice(1);
    if (hash) {
      const parts = hash.split('-');
      if (parts.length === 2 && domainTabs.some((t) => t.dataset.domain === parts[0])) {
        curDomain = parts[0];
        curView = parts[1];
      } else if (viewBtns.some((b) => b.dataset.view === hash)) {
        curView = hash;
      } else if (domainTabs.some((t) => t.dataset.domain === hash)) {
        curDomain = hash;
      }
    }

    function updateDomainView() {
      domainTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.domain === curDomain)));
      domainPanels.forEach((p) => (p.hidden = p.dataset.domainPanel !== curDomain));
      viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === curView));

      const activeDomainPanel = domainPanels.find((p) => p.dataset.domainPanel === curDomain);
      if (activeDomainPanel) {
        activeDomainPanel.querySelectorAll('[data-view-panel]').forEach((vp) => {
          vp.hidden = vp.dataset.viewPanel !== curView;
        });
        loadVisibleFrames(activeDomainPanel);
      }
      history.replaceState(null, '', `#${curDomain}-${curView}`);
    }

    domainTabs.forEach((t) =>
      t.addEventListener('click', () => {
        curDomain = t.dataset.domain;
        updateDomainView();
      })
    );

    viewBtns.forEach((b) =>
      b.addEventListener('click', () => {
        curView = b.dataset.view;
        updateDomainView();
      })
    );

    updateDomainView();
  }

  // 2. 단일 탭 페이지 (기존 3탭 구조)
  const tabs = [...document.querySelectorAll('.tabs button[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  if (tabs.length && panels.length) {
    function showTab(name) {
      if (!tabs.some((t) => t.dataset.tab === name)) name = tabs[0].dataset.tab;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
      panels.forEach((p) => (p.hidden = p.dataset.panel !== name));
      const activePanel = panels.find((p) => p.dataset.panel === name);
      loadVisibleFrames(activePanel);
    }

    tabs.forEach((t) =>
      t.addEventListener('click', () => {
        history.replaceState(null, '', `#${t.dataset.tab}`);
        showTab(t.dataset.tab);
      })
    );
    showTab(location.hash.slice(1));
  }

  // 3. 스팟 번호 뱃지 주입 및 클릭 인터랙션
  const spots = [...document.querySelectorAll('.spot[data-n]')];
  const points = [...document.querySelectorAll('.point[data-n]')];

  spots.forEach((s) => s.insertAdjacentHTML('afterbegin', `<span class="badge">${s.dataset.n}</span>`));

  function activate(n, from) {
    spots.forEach((s) => s.classList.toggle('active', s.dataset.n === n));
    points.forEach((p) => p.classList.toggle('active', p.dataset.n === n));
    const target = (from === 'spot' ? points : spots).find((el) => el.dataset.n === n);
    target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  spots.forEach((s) =>
    s.addEventListener('click', (e) => {
      e.stopPropagation(); // 중첩 영역은 가장 안쪽 번호만
      activate(s.dataset.n, 'spot');
    })
  );
  points.forEach((p) => p.addEventListener('click', () => activate(p.dataset.n, 'point')));
})();
