import promptSync from 'prompt-sync';
const prompt = promptSync();

let login = prompt('Input login: ');
let password =  Number(prompt('Input passworf: '));

if (login=='admin' && password==12345) 
{
    console.log('Login successful');
} 
else
{
    console.log('Access denied');
}