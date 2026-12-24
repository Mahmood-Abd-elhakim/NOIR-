import { Product } from "./product.js";
import { Item } from "./item.js";
import { Cart } from "./cart.js";

// 1. Create Product
const product = new Product({
    id: 1,
    title: "Classic T-Shirt",
    description: "Cotton T-Shirt",
    category: "mens-shirts",
    oldPrice: 100,
    discountPercentage: 20,
    rating: 4.5,
    images: ["image.jpg"]
});

console.log("===== PRODUCT TEST =====");
console.log("Product:", product);
console.log("New Price:", product.getNewPrice());


// 2. Create Item
const item = new Item({
    product,
    quantity: 3
});

console.log("===== ITEM TEST =====");
console.log("Item:", item);
console.log("Quantity:", item.quantity);
console.log("Total Price:", item.totalPrice());


// 3. Create Cart
const cart = new Cart();

console.log("===== CART TEST =====");

// Add Product
console.log("Add Item:", cart.addItem(product, 2));

console.log("Add Same Product:", cart.addItem(product, 3));

console.log("Total Items:", cart.getTotalItems());
console.log("Total Quantity:", cart.getTotalQuantity());
console.log("Total Price:", cart.getTotalCartPrice());

// Cart State
console.log("Cart Items:", cart.items);

// Cart Statistics
console.log("Total Items:", cart.getTotalItems());
console.log("Total Quantity:", cart.getTotalQuantity());
console.log("Total Price:", cart.getTotalCartPrice());

try {
    cart.addItem(product, 1);
} catch (error) {
    console.log("Expected Error:", error.message);
}