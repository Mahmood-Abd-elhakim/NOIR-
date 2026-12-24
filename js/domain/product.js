export class Product{
    constructor({
        id,
        title,
        description,
        category,
        oldPrice,
        discountPercentage = 0,
        rating,
        images = [], 
    }){  
        this.id = id,
        this.title = title.trim(),
        this.description = description,
        this.category = category,
        this.oldPrice = Number(oldPrice.toFixed(2)),
        this.discountPercentage = Number(discountPercentage.toFixed(2)),
        this.rating = rating,
        this.images = images
    }
    getNewPrice(){
       return Number((this.oldPrice - (this.oldPrice * this.discountPercentage / 100)).toFixed(2))
    }
}