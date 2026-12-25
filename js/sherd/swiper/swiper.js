// hero swiper 
    var heroSwiper = new Swiper('.swiper-hero', {
    navigation:{
        nextEl:".swiper-button-next.btn-swip",
        prevEl:".swiper-button-prev.btn-swip",
    },
    autoplay:{
        delay: 2500
    },
    loop:true,
    });
    
// tranding swiper
var trendingSwiper = new Swiper('.trending-swiper', {
    slidesPerView: 2,
    spaceBetween: 10,
    loop: true,
    breakpoints: {
        572: { slidesPerView: 3, spaceBetween: 20 },
        809: { slidesPerView: 4, spaceBetween: 25 },
        1200: { slidesPerView: 5, spaceBetween: 25 },
    },
    navigation: {
        nextEl: '.trending-swiper .swiper-button-next',
        prevEl: '.trending-swiper .swiper-button-prev',
    },
});