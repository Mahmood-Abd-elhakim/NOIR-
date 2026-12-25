export class GetProducts{
    constructor(productService){
        this.productService = productService
    }
    execute(){
        return this.productService.getAll()
    }
}