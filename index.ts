import promptSync from 'prompt-sync';
const prompt = promptSync();

/*1
let login = prompt('Input login: ');
let password =  Number(prompt('Input passworf: '));

if (login=='admin' && password==12345)
    {
        console.log('Login successful');
    } 
else {
    console.log('Access denied');
}

//2
let num =  Number(prompt('Input passworf: '));
if (num%2==0) 
{
    console.log('Even number');
} 
else
{
    console.log('Odd number');
}


//3
let year =  Number(prompt('Input your year of birth: '));

if (2025-year>=18) 
{
    console.log('Access allowed');
} 
else
{
    console.log('Access is limited.');
}


//4
let price = Number(prompt('Enter the price of the product: '));
let tax = Number(prompt('Enter the product tax in percentage: '));
console.log(`Total cost of goods: ${price + price * (tax / 100)}`);
*/

//5
let num = Number(prompt('Enter number: '));
switch (true) {
    case (num >=90 && num<=100):
        console.log("It is A");
        break;
    case (num >=70 && num<=89):
        console.log("It is B");
        break;
    case (num >=50 && num<=69):
        console.log("It is C");
        break;
    case (num <=50) :
        console.log("It is F");
        break;
}

//7
let nums = Number(prompt('Enter number: '));
if (nums%3==0 && nums%5!=0) 
{
    console.log('It is divided into 3');
} 
else if (nums%3!=0 && nums%5==0)
{
    console.log('It is divided into 5');
}

else if (nums%3==0 && nums%5==0) 
{
    console.log('It is divisible by 3 and 5');
}

else if (nums%3!=0 && nums%5!=0) 
{
    console.log('It is not divisible by 3 and 5');
}