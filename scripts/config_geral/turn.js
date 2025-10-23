import mostrarCartas from "./show_cards.js";
import input from "./readline.js";

async function turno(jogador, CartasJogador) {

    mostrarCartas(jogador);

    let resposta = await input(`Oi, ${jogador.nome}, qual carta deseja jogar?\n`);
    let cartaEscolhida = jogador.selecionar(resposta, CartasJogador);

    if (cartaEscolhida.tipo == 'ativada'){
        await turno(jogador, CartasJogador);
    } else {
        return;
    }
}

export default turno;