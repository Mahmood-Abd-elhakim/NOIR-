export class GetWishlist{
    constructor(wishlistRepository){
        this.wishlistRepository = wishlistRepository
    }
    execute(){
        return this.wishlistRepository.getAll()
    }
}