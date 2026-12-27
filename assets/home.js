const get = selector => document.querySelector(selector)

// Two families of curves form a static wave behind the portrait.
const wave = get('#wave')
wave.innerHTML = '<defs><linearGradient id="fade"><stop stop-color="#12a3aa" stop-opacity="0"/><stop offset=".5" stop-color="#12a3aa"/><stop offset="1" stop-color="#448bcc"/></linearGradient></defs>'
for (let i = 0; i < 48; i++) {
  const t = i / 47
  const line = document.createElementNS(wave.namespaceURI, 'path')
  line.setAttribute('d', `M360 ${420+t*106} C740 ${545-t*105} 835 ${202+t*260} 1050 ${218+t*140} S1340 ${-60+t*420} 1510 ${90+t*180}
    M540 ${475+t*84} C870 ${480-t*210} 919 ${-20+t*450} 1190 ${205+t*134} S1440 ${340-t*220} 1590 ${160+t*190}`)
  line.setAttribute('fill','none')
  line.setAttribute('stroke','url(#fade)')
  line.setAttribute('stroke-width','.9')
  line.setAttribute('opacity','.32')
  wave.append(line)
}
document.querySelectorAll('.arrow').forEach(el => {
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>'
})
const toggle = get('#news button')
function showNews(expanded) {
  const entries = [...document.querySelectorAll('#updates li')]
  toggle.hidden = entries.length <= 4
  toggle.setAttribute('aria-expanded', expanded)
  toggle.firstElementChild.textContent = expanded ? 'Show less' : 'All news (' + entries.length + ')'
  entries.slice(4).forEach(item => item.hidden = !expanded)
}
showNews(false)
toggle.onclick = () => showNews(toggle.getAttribute('aria-expanded') !== 'true')

const menu = get('#menu'), more = get('#more'), nav = get('nav')
function setMenu(open, extra) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
  more.setAttribute('aria-expanded', extra)
  get('#other').hidden = !extra
}
menu.onclick = () => setMenu(!nav.classList.contains('open'), false)
more.onclick = () => setMenu(nav.classList.contains('open'), get('#other').hidden)
document.addEventListener('click', e => {
  if (!e.target.closest('#menu,.more') || e.target.closest('a')) setMenu(false,false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false,false)
})
const sections = [...document.querySelectorAll('main section')]
function highlight() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= 120).pop()
  nav.querySelectorAll('a').forEach(link => link.classList.toggle('active',link.hash === '#'+current?.id))
}
window.addEventListener('scroll', highlight, {passive:true})
highlight()

function theme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  get('#theme').setAttribute('aria-pressed',dark)
}
get('#theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark')
  theme(dark)
  localStorage.setItem('theme',dark ? 'dark' : 'light')
}
theme(localStorage.getItem('theme') === 'dark')
