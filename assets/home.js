const get = selector => document.querySelector(selector)

document.querySelectorAll('.arrow').forEach(el => {
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>'
})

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
