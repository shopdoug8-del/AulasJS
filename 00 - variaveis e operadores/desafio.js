let = precodocombustivel = 7.8;
let = gastomediodecombustivelporkm = 0.25;
let = distanciaemkm = 150;

let totalgasto = distanciaemkm / gastomediodecombustivelporkm;

console.log(
  "O total gasto com combustível para percorrer " +
    distanciaemkm +
    " km é: R$ " +
    totalgasto.toFixed(2),
);
