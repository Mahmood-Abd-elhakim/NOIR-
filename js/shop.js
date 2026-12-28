import { ApiProductRepository } from './infrastructure/repositories/ApiProductRepository.js'
const apiProductRepository = new ApiProductRepository();

import { ProductService } from './infrastructure/services/ProductService.js'
const productService = new ProductService(apiProductRepository);

import { GetProducts } from './application/Products/GetProducts.js'
const getProducts = new GetProducts(productService);

import { ShopPageView } from './presentation/views/ShopPageView.js'
const shopPageView = new ShopPageView();

import { ProductFilters } from './application/Products/filters/ProductFilters.js';
const productFilters = new ProductFilters();

let products 

async function refresh() {
    try {
        products = await getProducts.execute();
        shopPageView.render(products )
    } 
    catch(error) {
        console.log('error:', error);
    }
}
refresh()



