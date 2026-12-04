let tempo = Number(prompt("Digite o tempo gasto na viagem:"));
let velocidade = Number(prompt("Digite a velocidade média:"));

let distancia = tempo * velocidade;
let litrosUsados = distancia / 12;

console.log("Velocidade média: " + velocidade + " km/h");
console.log("Tempo gasto: " + tempo + " horas");
console.log("Distância percorrida: " + distancia + " km");
console.log("Litros utilizados: " + litrosUsados);