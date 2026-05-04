// Estruturas de repetição for ...of
// O for...of é uma estrutura de repetição introduzida no ECMAScript 2015 (ES6) que permite iterar sobre elementos de objetos iteráveis, como arrays, strings, mapas, conjuntos, entre outros. Ele é mais simples e legível do que o for...in quando se trata de iterar sobre os valores dos elementos.

// Exemplo de uso do for... of com um array
const listaDeEmails = [
  "agneloneto496@gmail.com",
  "sencal@gmail.com",
  "carollynesantos9@gmail.com",
];

for (const email of listaDeEmails) {
  console.log(`Enviando email para: ${email}`);
}

// Exemplo de uso do for... of com uma string
const nome = "agnelo";
for (let char of nome) {
  console.log(char);
}

