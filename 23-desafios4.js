/**
 * Função para verificar se um número é par.
 * @param {number} num - Número a ser verificado.
 * @returns {boolean} - true se for par, false se for ímpar.
 */
function isEven(num) {
  // Validação de entrada
  if (typeof num !== "number" || !Number.isFinite(num)) {
    throw new Error("O parâmetro deve ser um número válido.");
  }

  // Um número é par se o resto da divisão por 2 for zero
  return num % 2 === 0;
}

// Exemplos de uso:
try {
  console.log(isEven(4)); // true
  console.log(isEven(7)); // false
  console.log(isEven(-2)); // true
  console.log(isEven(0)); // true
} catch (error) {
  console.error(error.message);
}

// desafio 2:

let numero = [5, 7, 9, 15, 23]

const media = (numeros)=> numeros 