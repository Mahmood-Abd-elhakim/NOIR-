const openNav = document.querySelector('nav aside .open-nav')
const closeNave = document.querySelector('nav aside ul .close-nav')
const navmenu = document.querySelector('nav aside ul')

openNav.addEventListener('click', function(){
    openNav.classList.toggle('active')
    navmenu.classList.toggle('active')
})

closeNave.addEventListener('click', function(){
    navmenu.classList.remove('active')
    openNav.classList.remove('active')
})