import { WishlistRepository } from "./WishlistRepository.js";
import { Product } from "../../domain/product.js" 

export class LocalStorageWishlistRepository extends WishlistRepository{
    constructor(){
        super();
        this.storageKey = "noire-wishlist";
    }
    getAll(){
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data).map(product =>
            new Product(product)
        ) : [];
        
    }
    saveAll(products){
        localStorage.setItem(this.storageKey , JSON.stringify(products))
        return true
    }
    add(product){
        const data = this.getAll()
        const newProduct = data.find(item => 
            item.id === product.id
        )
        if(newProduct){
            return false
        } else{
           data.push(product)
        }
        localStorage.setItem(this.storageKey , JSON.stringify(data))
        return true
    }
    remove(id){
        const data = this.getAll();
        const product = data.find(item => 
            item.id === id
        )
        if(product){
            const newData = data.filter(item => 
                item.id !== product.id
            )
            localStorage.setItem(this.storageKey , JSON.stringify(newData))
            return true
        }
        else{
            return false
        }
    }
    removeAll(){
        localStorage.removeItem(this.storageKey)
    }

}