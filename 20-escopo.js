// Escopo em JavaScript
//o escopo determina a visibilidade e acessibilidade de variáveis e funções em diferentes partes do código.
// Existem dois tipos principais de escopo em JavaScript: escopo global e escopo local (ou escopo de função).

// Escopo Global
// Variáveis declaradas fora de qualquer função ou bloco têm escopo global e podem ser acessadas de qualquer parte do código.

let escopoGlobal = "Eu sou uma variável global";

function mostrarEscopoGlobal() {
  console.log(escopoGlobal); // Acessando a variável global dentro da função
}

mostarEscopoGlobal(); // Chama a função para mostrar o escopo global"
console.log(escopoLocal); // Erro: "variável não acessivel fora da funçaõ"
console.log(escopoGlobal); // "Acessivel fora da função"
