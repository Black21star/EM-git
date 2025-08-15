import promptSync from 'prompt-sync';
const prompt = promptSync();

interface User {
    fullName?: string
    username?: string
    login?: string
    email?: string
    pass?: string
    date?: Date
}
//1
function fullName(u, n:string , s:string):string {
    if(n.length == null || s.length == null) {
        console.log("First and last name cannot be empty ")
        return
    }else{
        console.log(`Full name user: ${u.fullName}`)
    }
}

function One(){
    let name:string = prompt("Input your name: ");
    let surname:string = prompt("Input your surname: ");

const user: User = {
        fullName: `${name} ${surname}`
    }

    fullName(user, name, surname)
}

//2
const admin: User = {
        login: "admin",
        pass: "12345"
    };

function check(userString:string, systemValue:string):boolean 
{
    if(userString == systemValue)
        return true;
    else
        return false;
}

function Two(){
    let login = prompt('Input login: ');
    let password =  prompt('Input password: ');

if (check(login, "admin") && check(password, "12345")){
    console.log('Login successful');
}
else{
    console.log('Access denied');
}
}

//3
function Three() {
    if (productName < 0 || description.length < 0 || quantity <= 0 || price <= 0) {
         console.log("Всі поля повинні бути заповнені!")
         return null;
        }
        if (productName < 5 || description.length < 5 || quantity <= 5 || price <= 5) {
            console.log(`Текст в полі заповнено менше 5 символів!`)
                }
            }
    
let productName = prompt('Input product name: ');
let  description =  prompt('Input product description: ');
let quantity =  Number(prompt('Input quantity of goods: '));
let price =  Number(prompt('Input the price of the product: '));

if (productName < 2 || description.length < 5 || quantity <= 0 || price <= 0) {
        console.log("Всі поля повинні бути заповнені коректно!")
    }else {
        console.log(`Назва: ${productName}, Опис: ${description}, Кількість: ${quantity}, Ціна: ${price} грн`)
    }


//4
function IMT(h:number, w:number) {
    const body = w / ((h / 100) ** 2)

    if (body < 18.5) {
        console.log("Недостатня вага")
    }else if (body >= 18.5 && body < 24.9) {
        console.log("Норма")
    }
    else if (body >= 25 && body < 29.9) {
        console.log("Надмірна вага")}
}

function Four() {
    const cantimeters = Number(prompt("Введіть довжину в сантиметрах: ").trim())
    const weight = Number(prompt("Введіть вагу в кілограмах: ").trim())

    if (cantimeters <= 0 || weight <= 0) {
        console.log("Введіть коректні значення для довжини та ваги!")
        return null
    }
    IMT(cantimeters, weight)
}

//5