import { Wishlist } from "../../domain/wishlist.js"

export class ClearWishlist{
    constructor(wishlistRepository){
        this.wishlistRepository = wishlistRepository
    }
    execute(){
        const products = this.wishlistRepository.getAll()
        const wishlist = new Wishlist(products);
        wishlist.clearWishlist()
        
        return this.wishlistRepository.saveAll(wishlist.products)
    }
}