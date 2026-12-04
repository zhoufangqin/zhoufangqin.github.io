// Language switch, theme toggle and mobile menu for zhoufangqin.github.io
{
const root = document.documentElement;

/* language */
const btns = document.querySelectorAll('.lang button');
const setLang = l => {
  root.classList.toggle('zh', l === 'zh');
  root.lang = l === 'zh' ? 'zh-CN' : 'en';
  document.title = l === 'zh' ? '周芳琴 Fangqin Zhou' : 'Fangqin Zhou';
  btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l));
  try { localStorage.setItem('lang', l); } catch (e) {}
};
btns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
let start = 'en';
try { start = localStorage.getItem('lang') || ((navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'); } catch (e) {}
const q = new URLSearchParams(location.search).get('lang');
if (q === 'zh' || q === 'en') start = q;
setLang(start);

/* theme: follows the system until the visitor picks one */
const themeBtn = document.getElementById('theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
themeBtn.addEventListener('click', () => {
  const t = isDark() ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
});

/* mobile menu */
const nav = document.getElementById('nav'), menu = document.getElementById('menu');
const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('#links a').forEach(a => a.addEventListener('click', close));
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
