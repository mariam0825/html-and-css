const PRODUCTS_URL ='https://fakestoreapi.com/products';
 
async function getProducts(url) {
    try{
        let response = await fetch(url);
        let data = await response.json();
        displayProducts(data);
        console.log (data);
    }catch(error){
        console.log(error);
    }
    
}

const mainContainer = document.querySelector(".mainContainer");


getProducts(PRODUCTS_URL);

function displayProducts(products){
    products.forEach((product)=> {
        const{description, price,title, category,rating, image} = product;

        mainContainer.innerHTML += `
         <div class="product">
                 <img src="${ image}" alt="">
                <p>${description}</p>
                <h4>&#8358; ${price}</h4>
                <h4>${title}</h4>
                <h3>${category} </h3>
                <p>${rating} </p>
            </div>
            `;
    });
}