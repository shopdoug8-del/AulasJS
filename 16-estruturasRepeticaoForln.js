// Estruturas de Repetição - for in

// for in - lê os índices ou chaves do objeto
const pessoa = {
  nome: "agnelo",
  idade: "20",
  profissao: "programador",
};

for (const atributo in pessoa) {
  console.log("O atributo" + atributo + "=" + pessoa[atributo]);
}
