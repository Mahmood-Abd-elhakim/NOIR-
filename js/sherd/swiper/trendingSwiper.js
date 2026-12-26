// tranding swiper
export function TrendingSwiper(){
    new Swiper('.trending-swiper', {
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
} 