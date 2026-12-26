import type { Category, createFilter } from '../data/changelog';

export function initChangelog(filterReleases: ReturnType<typeof createFilter>) {
  const page = document.querySelector<HTMLElement>('#changelog')!;
  const themeKey = `${page.dataset.project}-theme`;
  const stable = page.querySelector<HTMLInputElement>('#stable');
  const list = page.querySelector('section')!;
  const articles = Array.from(list.querySelectorAll('article'));
  const search = page.querySelector<HTMLInputElement>('input[type="search"]')!;
  const filters = page.querySelectorAll<HTMLButtonElement>('[data-kind]');
  const sort = page.querySelector<HTMLButtonElement>('#sort')!;
  const theme = page.querySelector<HTMLButtonElement>('#theme')!;
  const empty = page.querySelector<HTMLElement>('.empty')!;
  let category: Category = '全部更新';
  let oldest = false;

  function update() {
    const results = filterReleases(category, search.value, oldest, stable?.checked);
    const visible = new Set<string>(results.map(({ version }) => version));
    for (const article of articles) {
      article.hidden = !visible.has(article.id);
      article.querySelectorAll<HTMLElement>('[data-change]').forEach((item) => {
        item.hidden = category !== '全部更新' && item.dataset.change !== category;
      });
    }
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === category)));
    empty.hidden = results.length > 0;
    page.querySelector('#results')!.textContent = `共 ${results.length} 个版本`;
  }

  function clearFilters() {
    search.value = '';
    if (stable) stable.checked = false;
    category = '全部更新';
    update();
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    category = button.dataset.kind as Category;
    update();
  }));
  search.addEventListener('input', update);
  stable?.addEventListener('change', update);
  sort.addEventListener('click', () => {
    oldest = !oldest;
    sort.querySelector('span')!.textContent = oldest ? '最早优先' : '最新优先';
    list.append(...(oldest ? [...articles].reverse() : articles));
  });
  empty.querySelector('button')!.addEventListener('click', () => {
    clearFilters();
    search.focus();
  });

  function applyTheme(light: boolean) {
    page.classList.toggle('light', light);
    theme.setAttribute('aria-pressed', String(light));
  }
  try { applyTheme(localStorage.getItem(themeKey) === 'light'); } catch {}
  theme.addEventListener('click', () => {
    const light = !page.classList.contains('light');
    applyTheme(light);
    try { localStorage.setItem(themeKey, light ? 'light' : 'dark'); } catch {}
  });

  for (const article of articles) {
    const button = article.querySelector<HTMLButtonElement>('.copy')!;
    button.hidden = false;
    let timer: number;
    button.addEventListener('click', async () => {
      const url = new URL(location.pathname, location.origin);
      url.hash = article.id;
      try {
        await navigator.clipboard.writeText(url.href);
        const status = button.querySelector('span')!;
        status.textContent = '已复制';
        clearTimeout(timer);
        timer = window.setTimeout(() => { status.textContent = ''; }, 1800);
      } catch {
        window.prompt('复制版本链接', url.href);
      }
    });
  }

  // A shared anchor must also open when filters have hidden that release.
  function showAnchor() {
    const target = articles.find((article) => article.id === location.hash.slice(1));
    if (!target) return;
    clearFilters();
    target.scrollIntoView();
  }
  window.addEventListener('hashchange', showAnchor);
  page.querySelector<HTMLElement>('.toolbar')!.hidden = false;
  update();
  showAnchor();
}
