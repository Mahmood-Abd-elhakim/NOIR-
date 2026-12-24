import { Cart } from "../../domain/cart";

export class AddToCart{
    constructor(cartRepository){
        this.cartRepository = cartRepository
    }
    execute(product, quantity){
        const items = this.cartRepository.getAll()
        const cart = new Cart(items)
        cart.addItem(product, quantity)

        return this.cartRepository.saveAll(cart.items)
        
    }
}