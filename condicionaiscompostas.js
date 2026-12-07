const leitor = require("prompt-sync")();
/*
const media = leitor("digite a media: ");
const frequencia = leitor("digite a frequencia em (%): ");

if (media >= 7 && frequencia >=75) {
    console.log("aprovado");
}
else {
    console.log("voce foi reprovado");
    console.log ("procure o professor");
}
*/
// const situacao = media >= 7 ? "aprovado" : "reprovado";
// boolean ? valor_se_verdadeiro : valor_se_falso

/*const valorDaCompra = Number(leitor("valor da compra: R$ "));
let desconto;
if (valorDaCompra <= 0) 
    console.log("engraçadinho");
 else {
    if (valorDaCompra >= 500)
        desconto = 15;
    else if (valorDaCompra >= 200)
        desconto = 10;
    else if (valorDaCompra >= 100)
        desconto = 5;
    else
        desconto = 0;

    const valorFinal = valorDaCompra - valorDaCompra * desconto / 100;
    console.log(`Desconto: ${desconto}%\nValor final: R$${valorFinal.toFixed(2)} reais.`);
}*/

console.log("Bem vindo a padoka magica");
console.log("Escolha um lanche:\n1 - Pao de queijo\n2 - Cuaso\n3 - Pao na chapa");

const opcao = leitor("Escolha o numero do lanche: ")

switch (opcao) {
    case "1":
        console.log("Saindo um pão de queijo!");
        break;
    case "2":
        console.log("Saindo um croissant!");
        break;
    case "3":
        console.log("Saindo um pão na chapa!");
        break;
    default:
        console.log("Não temos esse item no cardápio : (");
}