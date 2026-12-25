import { ProductRepository } from "./ProductRepository.js";
import { Product } from "../../domain/product.js"

export class ApiProductRepository extends ProductRepository {
    async getAll(){
        const res = await fetch('https://dummyjson.com/products?limit=0')
        if(!res.ok){
           throw new Error("Failed to fetch products");
        }
        const data = await res.json()

        const newData = data.products.filter(shopProduct => 
                shopProduct.tags.includes('clothing') || 
                shopProduct.tags.includes('footwear') ||
                shopProduct.tags.includes('watches') ||
                shopProduct.tags.includes('fashion accessories'))

        
        return newData.map(product => 
            new Product({
                id: product.id,
                title: product.title,
                description: product.description,
                category: product.category,
                oldPrice: product.price,
                discountPercentage: product.discountPercentage,
                rating: product.rating,
                images: product.images, 
            })
        )
    }
}