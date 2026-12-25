export class ProductService {
    constructor(productRepository) {
        this.productRepository = productRepository
    }
    getAll(){
        return this.productRepository.getAll()
    }

}
