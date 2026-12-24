// hero swiper 
    var heroSwiper = new Swiper('.slid-hero', {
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
    slidesPerView: 5,
    spaceBetween: 25,
    breakpoints:{
        0:{
            slidesPerView: 2,
            spaceBetween: 10,
            fontSize: 16, 
        },
        571.20:{
            slidesPerView: 3,
            spaceBetween: 20,
        },
        809: {
            slidesPerView: 4,
            spaceBetween: 25,
        },
    },
    navigation: {
        nextEl: ".trending-slid .swiper-button-next",
        prevEl: ".trending-slid .swiper-button-prev",
    },
    loop: true,
    });