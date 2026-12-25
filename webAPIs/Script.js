// setTimeout(() =>{

// console.log("Twomseconds......")
// },2000);

// console.log("Print One .......");
 setTimeout(() => {
         console.log("Two Seconds......")
     },1000);
// console .log("print Two......")


const PRODUCTS_URL ='https://dummyjson.com/products';

// function getProducts(url){
//     fetch(url).then((response) => {return response.json()})
//     .then((data) => {console.log(data)
//         localStorage.setItem("data",data)
//     })
//     .catch((error) => { console.log(error)})

// }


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

            // mainContainer.classList.add(mainContainer)

    });

}