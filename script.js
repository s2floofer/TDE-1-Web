function soma(a, b) {
  return a + b;
}

function subtracao(a, b) {
  return a - b;
}

function multiplicacao(a, b) {
  return a * b;
}

function divisao(a, b) {
  if (b === 0) return "Erro: divisão por zero";
  return a / b;
}


const numerosPares = (array) => array.filter(num => num % 2 === 0);
const media = (array) => array.reduce((soma, n) => soma + n, 0) / array.length;


function executar(a, b, funcao) {
  return funcao(a, b);
}

const numeros = [1, 2, 3, 4, 5, 6];

console.log("Soma:", soma(2, 3));
console.log("Subtração:", subtracao(5, 2));
console.log("Multiplicação:", multiplicacao(4, 3));
console.log("Divisão:", divisao(10, 2));

console.log("Números pares:", numerosPares(numeros));
console.log("Média dos pares:", media(numerosPares(numeros)));

console.log("Executar (callback multiplicação):", executar(5, 3, multiplicacao));
