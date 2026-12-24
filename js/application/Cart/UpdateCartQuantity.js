import { Cart } from "../../domain/cart";

export class UpdateCartQuantity{
    constructor(cartRepository){
        this.cartRepository = cartRepository
    }
    execute(productId, quantity){
        const items = this.cartRepository.getAll()
        const cart = new Cart(items)
        cart.updateQuantity(productId, quantity)

        return this.cartRepository.saveAll(cart.items)
    }
}