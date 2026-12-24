export const MAX_QUANTITY = 5;
export const MIN_QUANTITY = 1;

export class Item {
    
    constructor({
        product,
        quantity = MIN_QUANTITY,
        
    }){
        if(Number.isInteger(quantity) && quantity >= MIN_QUANTITY && quantity <= MAX_QUANTITY ){
        } else {
            throw new Error("Invalid quantity");
        }

        this.product = product,
        this.quantity = quantity
        
    }
    increaseQuantity(amount = MIN_QUANTITY){
        if(Number.isInteger(amount) && amount > 0 && this.quantity + amount <= MAX_QUANTITY ){
           return this.quantity += amount
        }
        else{
            return null
        }
    }
    decreaseQuantity(amount = MIN_QUANTITY){
        if(Number.isInteger(amount) && amount > 0 && this.quantity - amount >= MIN_QUANTITY ){
           return this.quantity -= amount
        }
        else{
            return null
        }
    }
    totalPrice(){
        return this.product.getNewPrice() * this.quantity
    }
}