import { Item, MIN_QUANTITY, MAX_QUANTITY } from "./item.js";

export class Cart{
    constructor(items = []){
        this.items = items;
    }
    addItem(product, quantity = MIN_QUANTITY){
        const existingItem = this.items.find(item =>
            item.product.id === product.id 
        );
        if( existingItem ){
            const done = existingItem.increaseQuantity(quantity) 
            if (done === null) {
                throw Error(`max quantity ${MAX_QUANTITY}`)
            }
            return true
        } else {
            const item = new Item({product, quantity})
            this.items.push(item)
            return true
        }
    }
    removeItem(productId){
        const removeThisOne = this.items.find( item =>
             item.product.id === productId
        )
        if(removeThisOne){
            const newItems = this.items.filter(item =>
                item.product.id !== removeThisOne.product.id
            )
            return  this.items = newItems
        } else {
            throw Error(`item not fond`)
        }
       
    }
    getTotalCartPrice(){
        const totalPrice = this.items.reduce((total, item) => {
            return total + item.totalPrice();
        }, 0);
        return Number(totalPrice.toFixed(2))
    }
    getTotalItems(){
        return this.items.length;
    }
    getTotalQuantity(){
        return this.items.reduce((total, item) => {
            return total + item.quantity;
        }, 0);
    }
    updateQuantity(productId, quantity){
        const findItem = this.items.find(item => 
            item.product.id === productId
        )
        if(findItem){
            const newQuantity = quantity
            const currentQuantity = findItem.quantity
            const amount = newQuantity - currentQuantity
            if(amount > 0 ){
                const result = findItem.increaseQuantity(amount)
                if(result !== null){
                    return result
                } else{
                    throw Error(`max quantity ${MAX_QUANTITY}`)
                }
            } 
            else if(amount < 0){
                const result = findItem.decreaseQuantity(-amount)
                if(result !== null){
                    return result
                } else {
                    throw Error(`min quantity ${MIN_QUANTITY}`)
                }
            } else{
                const result = currentQuantity
                return result
            }
        } else {
            throw Error(`item dont find`)
        }
    }
    clearCart(){
        this.items = [];
    }
}