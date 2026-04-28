// operadores lógicos

//&& -> AND(E lógico): retorna true se ambos os operandos forem verdadeiros
// || - OR (Ou lógico): retorna true se pelo menos um dos operandos for verdadeiro
// ! (NÃO lógico): inverte o valor lógico do operandor

// Exemplo do operador E (&&)
let x = 5;
let y = 10;

if (x > 0 && y > 0) {
  console.log("ambos, x e y são maiores que zero.");
} else {
  console.log("pelo menos um dos valores é falso.");
}

// Exemplo do operador ou lógico (||)
let a = -3;
let b = 7;

if (a > 0 || b > 0) {
  console.log("pelo menos um dos valores é maior que zero.");
} else {
  console.log("Nenhum dos valores é maior que zero.");
}

// Exemplo do operador NÃO lógico (!)

let souDesenvolvedor = true;

if (!souDesenvolvedor) {
  console.log("Não sou um desenvolvedor.");
} else {
  console.log("Eu sou um desenvolvedor.");
}
