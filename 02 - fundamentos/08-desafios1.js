// Desafio 01

let nome = "agnelo";
let idade = 20;
console.log(`sou o ${nome} e tenho ${idade} anos.`);

// Desafio 02

let mensagem = "caneta";
idade = 25;
console.log(mensagem);

// Desafio 03

let pessoa = {
  nome: "Agnelo Lima",
  idade: 30,
  profissao: "veterinário",
  taTrabahando: true,
  saudacao: function () {
    console.log("Olá, meu nome é " + this.nome);
  },
};

// Desafio 04

pessoa.hobbies = ["programação", "futebol", "música"];
console.log(pessoa.hobbies);

// Desafio 05
let media = 7.0;
console.log(`Se a média for 7 ou maior que 7 o aluno ta aprovado ${media}.`);
let media2 = 6.0;
console.log(
  `Se a média for menor que 6, o aluno ta reprovado por média ${media2}.`,
);
