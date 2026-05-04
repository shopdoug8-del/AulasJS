// Desafio 01 Arrays

const frutas = ["banana", "Maçã", "Laranja", "jaca", "manga"];
console.log(frutas.length);

// Desafio 02 for

for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

// Desafio 03 for in

let usuario = {
  nome: "Agnelo",
  email: "agneloneto496@gmail.com",
};
for (let chave in usuario) {
  console.log(chave + ": " + usuario[chave]);
}

// Desafio 04 for of

for (let fruta of frutas) {
  console.log(fruta);
}

// Desafio 05

function encontrarFruta(fruta) {
  for (let i = 0; i < frutas.length; i++) {
    if (frutas[i] === fruta) {
      return "Fruta encontrda";
    }
  }
  return "Fruta não encontrda";
}
console.log(encontrarFruta("banana"));
console.log(encontrarFruta("jaca"));
