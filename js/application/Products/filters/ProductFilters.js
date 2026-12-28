export class ProductFilters {
    filterByCategory(products, category) {
        if(category === 'all'){
            return products
        }
        else if(category === 'men'){
            return products.filter(product =>
                product.category.startsWith('mens')
            )
        }
        else if(category === 'women'){
            return products.filter(product =>
                product.category.startsWith('women')
            )
        }
        else if(category === 'accessories'){
            return products.filter(product =>
                product.category.endsWith('bags') ||
                product.category.endsWith('jewellery') ||
                product.category.endsWith('watches')
            )
        }
        else if(category === 'footwear'){
            return products.filter(product =>
                product.category.endsWith('shoes')
            )
        }
        else{
            throw new Error("cant fund it")
        }
    }

    filterByPrice(products, maxPrice) {}

    search(products, query) {}
}