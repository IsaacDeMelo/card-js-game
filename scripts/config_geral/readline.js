import readline from "readline";

// Configuração do Readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function input(pergunta){
    return new Promise(resposta => rl.question(pergunta, resposta))
}

export default input;