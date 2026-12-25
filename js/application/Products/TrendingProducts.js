export class TrendingProducts{
    execute(products){
        return products.filter(product => {
            return product.rating > 4;
        });
    }
}