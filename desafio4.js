const Itaipava = 9;
const quantidade = 3;
const desconto = 0.2;

const valorTotal = Itaipava * quantidade;
const valorDesconto = valorTotal - valorTotal * desconto;

console.log(`O valor total da compra é R$ ${valorTotal.toFixed(2)}`);
