
const PRODUCTS_URL ='https://fakestoreapi.com/products';
 
async function getProducts(url) {
    try{
        let response = await fetch(url);
        let data = await response.json();
        displayProducts(data.products);
        console.log (data.products);
    }catch(error){
        console.log(error);
    }
    
}

const mainContainer = document.querySelector(".mainContainer");


getProducts(PRODUCTS_URL);

function displayProducts(products){
    products.forEach((product)=> {
        const{description, price, images} = product;

        mainContainer.innerHTML += `
         <div class="product">
                 <img src="${ images[0]}" alt="">
                <p>${description}</p>
                <h4>&#8358; ${price}</h4>
            </div>
            `;
    });
}
