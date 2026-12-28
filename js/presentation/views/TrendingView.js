export class TrendingView{
    constructor() {
        this.products = document.querySelector('.trending-swiper #products')
    }
    render(products){
        const productsArray = products.map (product => {        
        return  `
                <div class="product swiper-slide">
                    <div class="product-img">
                        <a href="items-details.html?id=${product.id}">
                            <img class="img" src="${product.images[0]}" alt="${product.title}">
                            <img class="hover-img" src="${product.images[1]}" alt="${product.title}">
                        </a>
                        <span><i class="fa-regular fa-heart fa-2xs"></i></span>
                    </div>
                    <div class="product-text">
                        <p>${product.title}</p>
                    </div>
                    <div class="product-price">
                        <p>$${product.getNewPrice()}</p>
                        <span>
                            ${product.rating}
                            <i class="fa-solid fa-star"> </i> 
                        </span>
                    </div>
                    <button class="btn active" type="button" data-id ="${product.id}">Quick Add +</button>
                </div>
                `
        });
        const html = productsArray.join('')
        this.products.innerHTML = html
    }
}