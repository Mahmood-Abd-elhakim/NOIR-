import { Cart } from "../../domain/cart";

export class RemoveFromCart{
    constructor(cartRepository){
        this.cartRepository = cartRepository
    }
    execute(productId){
        const items = this.cartRepository.getAll()
        const cart = new Cart(items)
        cart.removeItem(productId)

        this.cartRepository.saveAll(cart.items)   
    }
}