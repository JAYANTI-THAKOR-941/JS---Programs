async function getProducts(){
    const res = await fetch('https://fakestoreapi.com/products')
    const products = await res.json()
    
    const productContainer = document.getElementById('productContainer')

    // card.classList.add('productCard')

    products.forEach((product)=>{
        let card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `
            <img src="${product.image}" alt="">
            <h3>${product.title.slice(0,25)}</h3>
            <div class='btn'>
                <p>Price:${product.price}</p>
                <button>Shop Now</button>
        </div>
        `;
        productContainer.appendChild(card);
    })

}

getProducts();