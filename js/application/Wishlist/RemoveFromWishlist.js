import { Wishlist } from "../../domain/wishlist.js"

export class RemoveFromWishlist{
    constructor(wishlistRepository){
        this.wishlistRepository = wishlistRepository
    }
    execute(){
        const products = this.wishlistRepository.getAll()
        const wishlist = new Wishlist(products);

        return this.wishlistRepository.saveAll(wishlist.products)
        
    }
}