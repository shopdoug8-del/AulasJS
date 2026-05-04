let diaSemana = Math.floor(Math.random() * 7);

let nomeDia;

switch (diaSemana) {
  case 0:
    nomeDia = "Hoje é domingo";
    break;
  case 1:
    nomeDia = "Hoje é segunda-feira";
    break;
  case 2:
    nomeDia = "Hoje é terça-feira";
    break;
  case 3:
    nomeDia = "Hoje é quarta-feira";
    break;
  case 4:
    nomeDia = "Hoje é quinta-feira";
    break;
  case 5:
    nomeDia = "Hoje é sexta-feira";
    break;
  case 6:
    nomeDia = "Hoje é sábado";
    break;
  default:
    nomeDia = "Número inválido, não existe mais dias na semana";
}

console.log(nomeDia);

//desafio 2

let numero = 5;

if (numero >= 10 && numero <= 20) {
  console.log("O número está entre 10 e 20.");
} else if (numero === 5) {
  console.log("O número é igual a 5.");
} else {
  console.log("Seu número é NADA.");
}

//desafio 3
let nome = "agnelo";
let sobrenome = "lima";

if (nome === sobrenome) {
  console.log("Os nomes são iguais.");
} else {
  console.log("Os nomes são diferentes.");
}
