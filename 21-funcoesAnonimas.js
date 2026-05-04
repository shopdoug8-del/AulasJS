// Funções Anônimas
// São funções sem nome, geralmente atribuídas a variedades ou passadas como argumentos para outras funções. Elas são úteis para criar funções de forma rápida e concisa, especialmente em situações onde a função será usada apenas uma vez.

// Exemplo: Atribuindo um função anônima a uma variável
const saudacao = function (nome) {
  return `Olá, ${nome}! `;
};

console.log(saudacao("Agnelo"));

// Exemplo: Passando uma função anônima como argumento para outra função

setTimeout(function () {
  console.log("Esta mensagem será exibida após 2 segundos.");
}, 2000);
