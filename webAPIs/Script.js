// setTimeout(() =>{

// console.log("Twomseconds......")
// },2000);

// console.log("Print One .......");
 setTimeout(() => {
         console.log("Two Seconds......")
     },1000);
// console .log("print Two......")


const PRODUCTS_URL ='https://dummyjson.com/products';

function getProducts(url){
    fetch(url).then((response) => {return response.json()})
    .then((data) => {console.log(data)
        localStorage.setItem("data",data)
    })
    .catch((error) => { console.log(error)})

}
getProducts(PRODUCTS_URL);








console.log ("print.......");

function getName (){

    console.log("chinedu");
}