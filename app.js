const PUBLIC_PROJECTS = [
  {
    id: 'dzwonek',
    name: 'Dzwonek',
    category: 'mobile',
    status: 'Aktywny',
    isArchive: false,
    folder: 'projects/Dzwonek',
    stack: ['Android', 'Kotlin', 'Librus'],
    url: 'https://github.com/kripusek/Dzwonek',
    description:
      'Mobilny widok dziennika Librus Synergia na Androida: plan lekcji z zastępstwami, oceny z wagami, terminarz i przypomnienia.'
  },
  {
    id: 'natrasie',
    name: 'Na Trasie',
    category: 'mobile',
    status: 'Aktywny',
    isArchive: false,
    folder: 'projects/NaTrasie',
    stack: ['Android', 'Leaflet', 'GTFS-RT'],
    url: 'https://github.com/kripusek/NaTrasie',
    description:
      'Mapa GPS warszawskich autobusów i tramwajów odświeżana co 30 s, filtrowanie linii, numery taborowe i ulubione.'
  },
  {
    id: 'fala',
    name: 'Fala',
    category: 'mobile',
    status: 'Aktywny',
    isArchive: false,
    folder: 'projects/Fala',
    stack: ['Android', 'Android Auto', 'LRCLIB'],
    url: 'https://github.com/kripusek/Fala',
    description:
      'Odtwarzacz muzyki na Androida łączący YouTube Music, Audius i pliki lokalne z obsługą tekstów LRC/TTML i Android Auto.'
  },
  {
    id: 'pelican-control',
    name: 'Pelican Control',
    category: 'mobile',
    status: 'v2.2.0',
    isArchive: false,
    folder: 'projects/PelicanControl',
    stack: ['Kotlin', 'Compose', 'Keystore'],
    url: 'https://github.com/kripusek/PelicanControl',
    description:
      'Natywny klient panelu Pelican na Androida 10+ bez WebView, z szyfrowaniem kluczy API w Android Keystore.'
  },
  {
    id: 'kripusek-navigator',
    name: 'kripusek.top navigator',
    category: 'web',
    status: 'Online',
    isArchive: false,
    folder: 'projects/kripusek.top-navigator',
    stack: ['HTML', 'CSS', 'JS'],
    url: 'https://kripusek.top',
    description:
      'Główna strona nawigacyjna domeny kripusek.top zbierająca linki do sprzętu, oprogramowania, bloga i notatek.'
  },
  {
    id: 'supoclip',
    name: 'SupoClip',
    category: 'web',
    status: 'Aktywny',
    isArchive: false,
    folder: 'projects/supoclip',
    stack: ['Python', 'Web', 'AI Video'],
    url: 'https://www.supoclip.com',
    description:
      'Otwartoźródłowe narzędzie do automatycznego cięcia krótkich klipów wideo bez znaków wodnych, gotowe do self-hostingu.'
  },
  {
    id: 'anti-slop-ui',
    name: 'Anti-Slop UI Guardrails',
    category: 'web',
    status: 'Workspace',
    isArchive: false,
    folder: 'projects/',
    stack: ['Node.js', 'CSS', 'Agent Hooks'],
    description:
      'Zestaw reguł, tokenów projektowych i skrypt slop-guard.mjs pilnujący czytelnych interfejsów w środowisku.'
  },
  {
    id: 'yt-shorts-autoscroll',
    name: 'YouTube Shorts Auto-Scroll',
    category: 'web',
    status: 'Gotowy',
    isArchive: false,
    folder: 'projects/yt-shorts-autoscroll',
    stack: ['Extension', 'MV3', 'JS'],
    description:
      'Rozszerzenie do Chrome/Edge automatycznie przewijające YouTube Shorts po zakończeniu bieżącego filmu.'
  },
  {
    id: 'donwloadsite',
    name: 'kripusek.pl (Download Site)',
    category: 'web',
    status: 'Archiwum',
    isArchive: true,
    folder: 'projects/donwloadsite',
    stack: ['HTML', 'CSS', 'PHP'],
    description:
      'Starsza witryna kripusek.pl z sekcją kontakt, listą plików i archiwalnymi materiałami.'
  },
  {
    id: 'tlj2',
    name: 'tlj2',
    category: 'games',
    status: 'W trakcie',
    isArchive: false,
    folder: 'projects/tlj2',
    stack: ['Lua', 'LÖVE2D', 'Tiled'],
    description:
      'Gra 2D w silniku LÖVE2D z własnymi mapami, sprite’ami i bibliotekami pomocniczymi.'
  },
  {
    id: 'cs2server',
    name: 'CS2 Server & Autoexec',
    category: 'games',
    status: 'Config',
    isArchive: false,
    folder: 'projects/cs2server',
    stack: ['Source 2 CFG', 'CS2'],
    description:
      'Konfiguracje serwera Counter-Strike 2 (common.cfg, cs2server.cfg, _default.cfg) i ustawienia optymalizacyjne.'
  },
  {
    id: 'portal2-src',
    name: 'Portal 2 Source Code',
    category: 'games',
    status: 'Archiwum',
    isArchive: true,
    folder: 'projects/portal2-src',
    stack: ['C++', 'Source Engine'],
    description:
      'Lokalna kopia kodu źródłowego Portal 2 do analizy i eksperymentów z silnikiem Source.'
  },
  {
    id: 'npcplugin',
    name: 'NPCPlugin & plugin-npc',
    category: 'archive',
    status: 'Archiwum',
    isArchive: true,
    folder: 'projects/idea/npcplugin',
    stack: ['Java', 'Gradle', 'Minecraft'],
    description:
      'Wtyczki serwerowe do Minecrafta pisane w IntelliJ IDEA do obsługi postaci niezależnych (NPC).'
  },
  {
    id: 'pycharm-projects',
    name: 'Skrypty PyCharm (4 projekty)',
    category: 'archive',
    status: 'Archiwum',
    isArchive: true,
    folder: 'projects/pycharm/',
    stack: ['Python', 'PyCharm'],
    description:
      'Cztery mniejsze eksperymenty w Pythonie (gminiapikey, pythonProject, pythonProject1 z labiryntem i logo DVD, pythonProject2).'
  }
];

const state = {
  query: '',
  category: 'all',
  unlockedPrivate: null
};

const el = {
  searchInput: document.getElementById('searchInput'),
  searchClear: document.getElementById('searchClear'),
  projectList: document.getElementById('projectList'),
  emptyState: document.getElementById('emptyState'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  visibleCount: document.getElementById('visibleCount'),
  totalCount: document.getElementById('totalCount'),
  filterBtns: [...document.querySelectorAll('.tab-btn[data-category]')],
  vaultToggleBtn: document.getElementById('vaultToggleBtn'),
  vaultDialog: document.getElementById('vaultDialog'),
  vaultForm: document.getElementById('vaultForm'),
  vaultPassword: document.getElementById('vaultPassword'),
  vaultError: document.getElementById('vaultError'),
  vaultCancelBtn: document.getElementById('vaultCancelBtn'),
  vaultCancelX: document.getElementById('vaultCancelX'),
  vaultSubmitBtn: document.getElementById('vaultSubmitBtn'),
  privateSection: document.getElementById('privateSection'),
  privateHeading: document.getElementById('privateHeading'),
  privateList: document.getElementById('privateList'),
  lockVaultBtn: document.getElementById('lockVaultBtn'),
  themeToggle: document.getElementById('themeToggle')
};

function initTheme() {
  const saved = localStorage.getItem('spis_theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const apply = (next) => {
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('spis_theme', next);
    el.themeToggle.textContent = next === 'dark' ? 'Jasny' : 'Ciemny';
    el.themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
  };
  apply(saved || preferred);
  el.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    apply(current === 'dark' ? 'light' : 'dark');
  });
}

function createProjectItem(project, isPrivate = false) {
  const li = document.createElement('li');
  li.className = 'project-item';

  const top = document.createElement('div');
  top.className = 'item-top';

  const title = document.createElement('h2');
  title.className = 'item-title';

  if (project.url) {
    const link = document.createElement('a');
    link.className = 'item-link';
    link.href = project.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = project.name;
    title.appendChild(link);
  } else {
    title.textContent = project.name;
  }

  const status = document.createElement('span');
  status.className = 'item-status';
  const dot = document.createElement('span');
  dot.className = isPrivate
    ? 'status-dot is-private'
    : project.isArchive
      ? 'status-dot is-archive'
      : 'status-dot';
  dot.setAttribute('aria-hidden', 'true');
  status.append(dot, document.createTextNode(project.status));

  top.append(title, status);

  const desc = document.createElement('p');
  desc.className = 'item-desc';
  desc.textContent = project.description;

  const meta = document.createElement('div');
  meta.className = 'item-meta';
  meta.textContent = `${project.folder}  ·  ${project.stack.join(' · ')}`;

  li.append(top, desc, meta);
  return li;
}

function renderPublicProjects() {
  const q = state.query.trim().toLowerCase();
  const filtered = PUBLIC_PROJECTS.filter((p) => {
    const matchCat = state.category === 'all' || p.category === state.category;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [p.name, p.description, p.folder, p.status, ...p.stack].join(' ').toLowerCase();
    return haystack.includes(q);
  });

  el.totalCount.textContent = String(PUBLIC_PROJECTS.length);
  el.visibleCount.textContent = String(filtered.length);

  el.projectList.replaceChildren(...filtered.map((p) => createProjectItem(p, false)));
  el.emptyState.classList.toggle('is-hidden', filtered.length > 0);
}

function renderPrivateProjects() {
  if (!state.unlockedPrivate) {
    el.privateSection.classList.add('is-hidden');
    el.privateList.replaceChildren();
    el.vaultToggleBtn.textContent = 'Admin';
    return;
  }

  el.privateSection.classList.remove('is-hidden');
  el.privateList.replaceChildren(...state.unlockedPrivate.map((p) => createProjectItem(p, true)));
  el.vaultToggleBtn.textContent = 'Panel admina';
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function decryptVault(password) {
  const resp = await fetch('./vault-payload.json', { cache: 'no-store' });
  if (!resp.ok) throw new Error('Nie udało się wczytać danych.');
  const payload = await resp.json();

  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: b64ToBytes(payload.salt),
      iterations: payload.iterations,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b64ToBytes(payload.iv) },
    key,
    b64ToBytes(payload.ciphertext)
  );

  return JSON.parse(new TextDecoder().decode(plaintext));
}

// Search & Filter Events
el.searchInput.addEventListener('input', () => {
  state.query = el.searchInput.value;
  el.searchClear.classList.toggle('is-hidden', state.query.length === 0);
  renderPublicProjects();
});

el.searchClear.addEventListener('click', () => {
  el.searchInput.value = '';
  state.query = '';
  el.searchClear.classList.add('is-hidden');
  renderPublicProjects();
  el.searchInput.focus();
});

el.resetFiltersBtn.addEventListener('click', () => {
  el.searchInput.value = '';
  state.query = '';
  state.category = 'all';
  el.searchClear.classList.add('is-hidden');
  for (const btn of el.filterBtns) {
    const active = btn.dataset.category === 'all';
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  renderPublicProjects();
});

for (const btn of el.filterBtns) {
  btn.addEventListener('click', () => {
    state.category = btn.dataset.category;
    for (const b of el.filterBtns) {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    }
    renderPublicProjects();
  });
}

document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    document.activeElement !== el.searchInput &&
    !el.vaultDialog.open
  ) {
    e.preventDefault();
    el.searchInput.focus();
  }
});

// Vault Dialog & Encryption
el.vaultToggleBtn.addEventListener('click', () => {
  if (state.unlockedPrivate) {
    el.privateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  el.vaultError.textContent = '';
  el.vaultPassword.value = '';
  el.vaultDialog.showModal();
});

function closeVaultDialog() {
  el.vaultDialog.close();
}

el.vaultCancelBtn.addEventListener('click', closeVaultDialog);
el.vaultCancelX.addEventListener('click', closeVaultDialog);

el.vaultForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  el.vaultError.textContent = '';
  const pw = el.vaultPassword.value;
  if (!pw) return;

  el.vaultSubmitBtn.disabled = true;
  el.vaultSubmitBtn.setAttribute('aria-busy', 'true');
  el.vaultSubmitBtn.textContent = 'Sprawdzanie...';

  try {
    const data = await decryptVault(pw);
    state.unlockedPrivate = data;
    el.vaultPassword.value = '';
    el.vaultDialog.close();
    renderPrivateProjects();
    el.privateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.privateHeading.focus({ preventScroll: true });
  } catch {
    el.vaultError.textContent = 'Nieprawidłowe hasło.';
    el.vaultPassword.select();
  } finally {
    el.vaultSubmitBtn.disabled = false;
    el.vaultSubmitBtn.removeAttribute('aria-busy');
    el.vaultSubmitBtn.textContent = 'Odblokuj';
  }
});

el.lockVaultBtn.addEventListener('click', () => {
  state.unlockedPrivate = null;
  renderPrivateProjects();
  el.vaultToggleBtn.focus();
});

// Progressive enhancement fallback for browsers without <dialog closedby="any">
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  el.vaultDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, el.vaultDialog);
  });
  el.vaultDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, el.vaultDialog)) el.vaultDialog.close();
  });
}

initTheme();
renderPublicProjects();
renderPrivateProjects();
