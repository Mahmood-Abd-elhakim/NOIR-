import { ApiProductRepository } from './infrastructure/repositories/ApiProductRepository.js'
const apiProductRepository = new ApiProductRepository();

import { ProductService } from './infrastructure/services/ProductService.js'
const productService = new ProductService(apiProductRepository);

import { GetProducts } from './application/Products/GetProducts.js'
const getProducts = new GetProducts(productService);

import { TrendingProducts } from './application/Products/TrendingProducts.js'
const trendingProducts = new TrendingProducts();

import { TrendingView } from './presentation/views/TrendingView.js'
const trendingView = new TrendingView();


import { TrendingSwiper } from './sherd/swiper/trendingSwiper.js'

let products 

async function refresh() {
    try {
        products = await getProducts.execute();
        const trending  = trendingProducts.execute(products);
        trendingView.render(trending )
        TrendingSwiper();
    } 
    catch(error) {
        console.log('error:', error);
    }
}

refresh()


