import { CartRepository } from "./CartRepository.js";
import { Item } from "../../domain/item.js"
import { Product } from "../../domain/product.js" 

export class LocalStorageCartRepository  extends CartRepository{
    constructor (){
        super();
        this.storageKey = "noire_cart";
    }
    getAll(){
        const data = localStorage.getItem(this.storageKey)
        return data ? JSON.parse(data).map(item => 
            new Item({
                product: new Product(item.product),
                quantity: item.quantity
            })
        ) 
        : [];
    }
    saveAll(items){
        localStorage.setItem(this.storageKey , JSON.stringify(items))
        return true
    }
    set(id, item){
        const data = this.getAll();
        const thisItem = data.findIndex(index => 
            index.product.id === id
        )
        if(thisItem >= 0){
            data[thisItem] = item
        } else{
            data.push(item)
        }
        localStorage.setItem(this.storageKey , JSON.stringify(data))
        return true
    }
    remove(id){
        const data = this.getAll()
        const findId = data.find(item =>
            item.product.id === id
        )
        if(findId){
            const newData = data.filter(item => 
                item.product.id !== findId.product.id
            )
            localStorage.setItem(this.storageKey , JSON.stringify(newData))
            return true
        } else{
            return false
        }

    }
    removeAll(){
        localStorage.removeItem(this.storageKey)
    }

}