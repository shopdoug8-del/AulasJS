// EStruturas condicionais parte 2
// switch case: é uma estrutura de controle de fluxo que permite executar diferentes blocos de código com base no valor de uma expressão.
//  Ele é útil quando você tem várias condições para verificar e deseja evitar o uso excessivo de if-else.

let fruta = "maça";

switch (fruta) {
  case "maça":
    console.log(" O valor da maça é R$ 2,00");
    break;
  case "banana":
    console.log(" O valor da banana é R$ 1,50");
    break;
  case "laranja":
    console.log(" O valor da laranja é R$ 1,00");
    break;
  default:
    console.log(" Fruta não encontrada");
}
