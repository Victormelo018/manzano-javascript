let A = prompt("Digite o valor de A:");
let B = prompt("Digite o valor de B:");

let auxiliar = A;

A = B;
B = auxiliar;

console.log("Valor de A após a troca: " + A);
console.log("Valor de B após a troca: " + B);