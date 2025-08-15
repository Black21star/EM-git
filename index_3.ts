import promptSync from 'prompt-sync';
import products from './products.json';
import { Console } from 'console';

type Product = {
  id:number,
  name:string,
  description:string,
  category:string,
  price:number,
  quantity:number,
  discount:number,
  reviewCount:number
}

//MAP
//1
const listpro:Product [] = products;
/*
const listname = listpro.map(products => products.name);
console.log(listname);

//2
const listnaori = listpro.map(products => ({name: products.name, price: products.price}));
console.log(listnaori);

//Filter
//3
const filltqua = listpro.filter(products => ({name: products.name, quantity: products.quantity > 20}));
console.log(filltqua);

//4
const filtprice = listpro.filter( products => products.price >= 100);
console.log(filtprice);
//5
const fillcateg = listpro.filter( products => products.category === 'Electronics');
console.log(fillcateg);
//6
const fillpric = listpro.filter(pric => (pric.price - ((pric.price/100) * pric.discount)) > 50);
console.log(fillpric);

//REDUCE
//7
const full = listpro.reduce((sum, products) => sum + products.price, 0);
console.log('All balance: ' + full);

//8
const avg = listpro.reduce((sum, products) => sum + products.price, 0);
console.log(avg/listpro.length);

//10
const sums = listpro.filter((sum, products) => (sum.price - ((sum.price/100) * sum.discount)) * sum.discount, 0 );
console.log(sums);

//11
const kill = listpro.filter(products => products.quantity == 0)
if(kill.length>0){
  console.log("All products in stock");
} else {
  console.log("Products are out of stock");
}
  

//12
const revie = listpro.reduce((sum, products) => sum + products.reviewCount, 0);
console.log('All review: ' + revie);

//14
const desc = listpro.reduce((lon, pro) => 
  {
    if (pro.description.length > lon.description.length) {
      return pro;
    } else {
      return lon;
    }
  });
console.log(desc); */
