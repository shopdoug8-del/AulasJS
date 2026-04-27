// Criando um objeto
let pessoa = {
  nome: "Agnelo Lima",
  idade: 30,
  profissao: "Desenvolvedor",
  taTrabahando: true,
  saudacao: function () {
    console.log("Olá, meu nome é " + this.nome);
  },
};

// Modificando propriedades
pessoa.idade = 31;
pessoa.profissao = "Engenheiro de Software";

console.log(pesssoa);

// Adicionando novas propriedades
pessoa.cidade = "Arapiraca";
console.log(pessoa);

// Deletando propriedades
delete pessoa.taTrabahando;
console.log(pessoa);
