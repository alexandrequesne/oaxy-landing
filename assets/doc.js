// Sommaire des pages de contenu : replié sur petit écran, section en cours surlignée à côté du texte.
(() => {
  const toc = document.querySelector(".toc details")
  if (!toc) return
  const narrow = matchMedia("(max-width: 960px)")
  const fold = () => { toc.open = !narrow.matches }
  fold()
  narrow.addEventListener("change", fold)
  const links = [...toc.querySelectorAll("a")]
  const sections = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))))
  let queued = false
  const mark = () => {
    queued = false
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    let current = 0
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) current = i })
    if (end && sections.at(-1)?.getBoundingClientRect().top < innerHeight) current = links.length - 1
    links.forEach((a, i) => {
      a.classList.toggle("is-current", i === current)
      if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current")
    })
  }
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(mark) } }, { passive: true })
  links.forEach(a => a.addEventListener("click", () => { if (narrow.matches) toc.open = false }))
  mark()
})()
