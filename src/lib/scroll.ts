export function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  window.scrollTo({
    top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 94),
    behavior: "smooth",
  })
}
