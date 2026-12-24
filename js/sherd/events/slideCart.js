const cartIcon = document.querySelector('.cart span')
const cart = document.querySelector('.slide-cart')
const cartCloseIcon = document.querySelector('#cart-close-icon')

cartIcon.addEventListener('click', function(){
    cart.classList.add('active')
})

cartCloseIcon.addEventListener('click', function(){
    cart.classList.remove('active')
})