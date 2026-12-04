/*console.log(5 === 5);
console.log(5 === "5");
console.log(5 == "5");
console.log(0 == "");
console.log(5 !== "5");
console.log(5 != "5");
*/

/*console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));

console.log(Boolean("0"));
console.log(Boolean(" "));
console.log(Boolean(42));
*/

const batata = require("prompt-sync")();
const idade = Number(batata("Digite sua idade: "));

if (idade >= 18) {
    console.log("Pode tirar a CNH")
    }
    else {
        console.log("Nao pode tirar CNH")
}
console.log("Consulta encerrada");








/*const batata = require("prompt-sync")();

const media = Number(prompt("digite sua media"));
const frequencia = Number(prompt("digite sua frequência (%): "));

if (media >= 7 && frequencia >= 75)
    console.log("Aprovado!");
else if (media < 7 && frequencia >= 75)
    console.log("reprovado por nota");
else if (frequencia < 75 && media >= 7)
    console.log("reprovado por frequencia");
else (frequencia < 75 && nota < 7);
console.log("reprovado por nota e frequencia");
*/


