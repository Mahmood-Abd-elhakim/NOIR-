export class Wishlist {
    constructor(products = []) {
        this.products = products;
    }
    addProduct(product){
        const item = this.products.find(producted => 
            producted.id === product.id
        )
        if(item){
            return false
        }else{
            this.products.push(product)
            return true
        }
    }
    removeProduct(productId){
        const item = this.products.find(product => 
            product.id === productId
        )
        if(item){
            const newList = this.products.filter(product => 
                product.id !== item.id
            )
            return this.products = newList
        } else{
            throw Error(`product not fond`)
        } 
    }
    hasProduct(productId){
        const item = this.products.some(product => 
            product.id === productId
        )
        return item
    }
    getTotalItems(){
        return this.products.length
    }
    clearWishlist(){
        this.products = []
    }
}