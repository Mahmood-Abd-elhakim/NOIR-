import { Wishlist } from "../../domain/wishlist.js"

export class AddToWishlist{
    constructor(wishlistRepository){
        this.wishlistRepository = wishlistRepository
    }
    execute(product){
        const products = this.wishlistRepository.getAll()
        const wishlist = new Wishlist(products);
        const newList = wishlist.addProduct(product)
        if(newList){
            return this.wishlistRepository.saveAll(wishlist.products)
        }
        else{
            return false
        }
        
    }
}