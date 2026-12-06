
function closeNav() {
  const sideNav = document.getElementById('mySideNav')

  if (!sideNav) return

  sideNav.style.width = '0'
  document.body.style.opacity = '1'
}

function openNav() {
  const sideNav = document.getElementById('mySideNav')

  if (!sideNav) return

  sideNav.style.width = '250px'
  document.body.style.opacity = '0.8'
}

function backToUp() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

export { closeNav, openNav, backToUp }
