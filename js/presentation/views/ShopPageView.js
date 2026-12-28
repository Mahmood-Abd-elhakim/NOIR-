export class ShopPageView{
    constructor(){
        this.cards = document.querySelector('.shop-cards .cards')
    }
    render(products){
        const cardsArray = products.map(product => {
        return `
                <div class="card" data-category="${product.category}">
                    <div class="dis">
                        <span>${product.discountPercentage}%</span>
                    </div>
                    <a href="items-details.html?id=${product.id}">
                        <img class="img" src="${product.images[0]}" alt="${product.title}">
                        <img class="hover-img" src="${product.images[1]}" alt="${product.title}">
                    </a>
                    <div class="text">
                        <div class="name">
                            <p>${product.title}</p>
                            <button class="wishlist" data-id="${product.id}"> <i class="fa-regular fa-heart fa-2xs"></i> </button>
                        </div>

                        <p class="new-price">$${product.getNewPrice()}<span class="old-price">$${product.oldPrice}</span> </p>

                        <div class="reat-cart">
                            <p><i class="fa-solid fa-star"></i><span>${product.rating}</span></p>
                            <button data-id="${product.id}"><i class="fa-brands fa-opencart"></i></button>
                        </div>
                    </div>
                </div>
            `
        });
        const cardsHtml = cardsArray.join('')
        this.cards.innerHTML = cardsHtml
    }
}