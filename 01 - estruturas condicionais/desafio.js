const precoEtanol = 4.5;
const precoGasolina = 5.89;
const tipoCombustivel = "gasolina";
const gastoMedio = 10; // km/l
const distancia = 112; // km

if (tipoCombustivel === "etanol") {
  varlorGasto = (distancia / gastoMedio) * precoEtanol;
} else {
  valorGasto = (distancia / gastoMedio) * precoGasolina;
}

console.log(
  "o valor gasto para realizar esta viagem é: R$ " + valorGasto.toFixed(2),
);
