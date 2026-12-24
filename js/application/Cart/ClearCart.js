import { Cart } from "../../domain/cart";

export class ClearCart{
    constructor(cartRepository){
        this.cartRepository = cartRepository
    }
    execute(){
        const items = this.cartRepository.getAll()
        const cart = new Cart(items)
        cart.clearCart()

        return this.cartRepository.saveAll(cart.items) 
    }
}