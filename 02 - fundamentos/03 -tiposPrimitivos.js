// tipos primitivos
// string
// number
// boolean
// undefined
// null
// symbol

// string: representa uma sequência de caracteres
let nome = "Agnelo lima";
let nome2 = "Carollyne";
let nome3 = "João";
let nome4 = "Grimm";

//number: representa números, tanto inteiros quanto decimais
let idade = 30;
let altura = 1.75;

//boolean: representa um valor lógico, que pode ser verdadeiro (true) ou falso (false)
let isStudent = true;
let isEmployed = false;

let eEstudante = true;
let eCasado = false;

//undefined: representa uma variável que foi declarada, mas ainda não foi atribuída um valor
let endereco; // A variável endereco é declarada, mas não recebe um valor, portanto é undefined
let telefone; // A variável telefone é declarada, mas não recebe um valor, portanto é undefined
console.log(endereco); // Imprime undefined no console, pois a variável endereco não foi atribuída um valor

//null: representa a ausência intencional de um valor
let salario = null;

// symbol: representa um valor único e imutável, geralmente usado para identificar propriedades de objetos
let id = Symbol("id");
let id2 = Symbol("id");

console.log(nome); //Agnelo lima
console.log(nome2); //Carollyne
console.log(nome3); //João
console.log(nome4); //Grimm
console.log(idade); //30
console.log(altura); //1.75
console.log(isStudent); //true
console.log(isEmployed); //false
console.log(eEstudante); //true
console.log(eCasado); //false
console.log(endereco); //undefined
console.log(telefone); //undefined
console.log(salario); //null
console.log(id); //Symbol(id)
console.log(id2); //Symbol(id)
console.log(id === id2); //false, pois cada símbolo é único, mesmo que tenham a mesma descrição
