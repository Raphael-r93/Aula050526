const prompt = require('prompt-sync')();

const nomes = []

let nome = ""


while(nome != "Sair"){

    nome = prompt("Digite um nome (ou sair para encerrar) ")

    if(nome !== "Sair"){
        nomes.push(nome)
    }

}
console.log(nomes)