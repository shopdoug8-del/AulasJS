const valordoKWH = 0.05;
const consumoMedio = 280;
const taxaaAdicional = 0.15;

const valorTotal = valordoKWH + consumoMedio * taxaaAdicional;

console.log(`O valor total a ser pago é: R$ ${valorTotal.toFixed(2)}`);
