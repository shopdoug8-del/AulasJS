// Arrays são obejetos que armazenam listas de valores,em uma única variável.

// Declarando um array
let frutas = ["maçã", "banana", "laranja"];

// Acessando elementos do array
console.log(frutas[2]); // Acessa o segundo elemento do array (laranja)

// Adicionando um elemento ao final do array
frutas.push("uva");
console.log(frutas); // Agora o array inclui "uva"

// Removendo o último elemento do array
let ultimafruta = frutas.pop();
console.log(ultimafruta); // Imprime "uva"
console.log(frutas); // O array volta a ser ["maçã", "banana", "laranja"]
