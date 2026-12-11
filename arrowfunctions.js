/* 
function oi () {
    console.log("Oi");
}
*/ 
const oi = () => console.log("oi");
oi();

// arrow function com parametros e duas linhas de console log

const oi2 = (nome) => {console.log(`oi ${nome}`) // usar crase `
                      console.log('tudo bem?')};
oi2("amigo");

// usar arrow functions com .map e .filter

const numeros = [1,2,3,4,5];

const cubo = numeros.map((elemento) => Math.pow(elemento,3)); // mapear cada elemento e elevar a 3
const par = numeros.filter((elemento) => elemento % 2 == 0); // filtrar apenas elementos pares

console.log(cubo, par);

// funcao para calcular circunferencia do circulo

const pi = 3.1415;

const circunferencia = (raio) => 2 * pi * raio;
console.log(circunferencia(2));