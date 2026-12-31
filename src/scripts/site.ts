const THEME_KEY = 'xendr1a-theme';

function setupTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    btn.setAttribute('aria-label', dark ? '切换到亮色模式' : '切换到暗色模式');
    btn.setAttribute('title', dark ? '亮色模式' : '暗色模式');
  };
  sync();
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    sync();
  });
}

interface SearchItem {
  title: string;
  url: string;
  date: string;
  description: string;
  tags: string[];
  categories: string[];
  content: string;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

function highlight(text: string, terms: string[]): string {
  const safe = escapeHtml(text);
  if (!terms.length) return safe;
  const pattern = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean).join('|');
  if (!pattern) return safe;
  return safe.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
}

function setupSearch() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input') as HTMLInputElement | null;
  const results = document.getElementById('search-results');
  const countEl = document.getElementById('search-count');
  const openBtn = document.getElementById('search-open');
  if (!modal || !input || !results) return;

  let index: SearchItem[] | null = null;
  let loading = false;
  let activeIndex = -1;

  const loadIndex = async () => {
    if (index || loading) return;
    loading = true;
    try {
      const res = await fetch('/search.json');
      index = (await res.json()) as SearchItem[];
    } catch {
      index = [];
    } finally {
      loading = false;
    }
  };

  const open = () => {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    input.value = '';
    results!.innerHTML = '<p class="search-hint mono">输入关键词开始搜索 · 支持中文与英文</p>';
    if (countEl) countEl.textContent = '';
    activeIndex = -1;
    loadIndex();
    requestAnimationFrame(() => input.focus());
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const render = (items: SearchItem[], terms: string[]) => {
    if (!terms.length) {
      results.innerHTML = '<p class="search-hint mono">输入关键词开始搜索 · 支持中文与英文</p>';
      if (countEl) countEl.textContent = '';
      return;
    }
    if (!items.length) {
      results.innerHTML = '<p class="search-hint mono">没有找到相关文章</p>';
      if (countEl) countEl.textContent = '0 条结果';
      return;
    }
    const shown = items.slice(0, 10);
    results.innerHTML = shown
      .map((item, i) => {
        let snippet = item.description || item.content.slice(0, 120);
        const lower = item.content.toLowerCase();
        const hit = terms.map((t) => lower.indexOf(t)).filter((n) => n > 60)[0];
        if (hit && hit > 0) snippet = item.content.slice(hit - 40, hit + 100);
        return `<a class="search-result" href="${item.url}" data-search-item="${i}">
          <div class="search-result-title">${highlight(item.title, terms)}</div>
          <div class="search-result-meta">${item.date}${item.categories.length ? ' · ' + escapeHtml(item.categories.join(' / ')) : ''}${item.tags.length ? ' · ' + item.tags.slice(0, 3).map((t) => '#' + escapeHtml(t)).join(' ') : ''}</div>
          <div class="search-result-desc">${highlight(snippet, terms)}</div>
        </a>`;
      })
      .join('');
    if (countEl) countEl.textContent = `${items.length} 条结果`;
    activeIndex = -1;
  };

  let timer: number | undefined;
  input.addEventListener('input', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(async () => {
      await loadIndex();
      const q = input.value.trim().toLowerCase();
      const terms = q.split(/\s+/).filter(Boolean);
      if (!terms.length || !index) return render([], terms);
      const matched = index.filter((item) => {
        const hay = `${item.title} ${item.description} ${item.categories.join(' ')} ${item.tags.join(' ')} ${item.content}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
      render(matched, terms);
    }, 120);
  });

  input.addEventListener('keydown', (e) => {
    const links = Array.from(results.querySelectorAll<HTMLAnchorElement>('.search-result'));
    if (e.key === 'ArrowDown' && links.length) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % links.length;
    } else if (e.key === 'ArrowUp' && links.length) {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + links.length) % links.length;
    } else if (e.key === 'Enter') {
      const target = links[activeIndex] || links[0];
      if (target) {
        e.preventDefault();
        window.location.href = target.href;
      }
      return;
    } else {
      return;
    }
    links.forEach((l, i) => l.classList.toggle('is-active', i === activeIndex));
    links[activeIndex]?.scrollIntoView({ block: 'nearest' });
  });

  openBtn?.addEventListener('click', open);
  modal.querySelectorAll('[data-search-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement;
    const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && modal.hidden)) {
      e.preventDefault();
      open();
    } else if (e.key === 'Escape' && !modal.hidden) {
      close();
    }
  });
}

function setupCopyButtons() {
  document.querySelectorAll<HTMLElement>('.prose pre').forEach((pre) => {
    if (pre.querySelector('.copy-code-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-code-btn';
    btn.textContent = 'COPY';
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent ?? pre.textContent ?? '';
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = 'COPIED';
      } catch {
        btn.textContent = 'FAILED';
      }
      window.setTimeout(() => (btn.textContent = 'COPY'), 1400);
    });
    pre.appendChild(btn);
  });
}

function setupToc() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]'));
  if (!links.length) return;
  const map = new Map<string, HTMLAnchorElement>();
  links.forEach((l) => map.set(l.dataset.tocLink!, l));
  const headings = [...map.keys()]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));
  if (!headings.length) return;
  const activate = (id: string) => {
    links.forEach((l) => l.classList.toggle('active', l.dataset.tocLink === id));
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      let current = headings[0].id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 140) current = h.id;
        else break;
      }
      activate(current);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function setupProgress() {
  const bar = document.getElementById('reading-progress-bar');
  const article = document.getElementById('post-article');
  if (!bar || !article) return;
  let ticking = false;
  const update = () => {
    const rect = article.getBoundingClientRect();
    const total = article.offsetHeight - window.innerHeight * 0.6;
    const scrolled = Math.min(Math.max(-rect.top + 80, 0), total);
    bar.style.width = `${total > 0 ? (scrolled / total) * 100 : 0}%`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

setupTheme();
setupSearch();
setupCopyButtons();
setupToc();
setupProgress();
