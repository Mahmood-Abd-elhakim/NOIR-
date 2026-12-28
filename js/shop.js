import { ApiProductRepository } from './infrastructure/repositories/ApiProductRepository.js'
import { ProductService } from './infrastructure/services/ProductService.js'
import { GetProducts } from './application/Products/GetProducts.js'
import { ProductFilters } from './application/Products/filters/ProductFilters.js'
import { ShopPageView } from './presentation/views/ShopPageView.js'

const apiProductRepository = new ApiProductRepository()
const productService = new ProductService(apiProductRepository)
const getProducts = new GetProducts(productService)

const productFilters = new ProductFilters()
const shopPageView = new ShopPageView()

let products 

async function refresh() {
    try {
        products = await getProducts.execute();
        shopPageView.render(products)

        shopPageView.bindApplyFilters((category) => {
            const filteredProducts = productFilters.filterByCategory(
                products,
                category
            )
            
            shopPageView.render(filteredProducts)
        })
    } 
    catch(error) {
        console.log('error:', error);
    }
}
refresh()



