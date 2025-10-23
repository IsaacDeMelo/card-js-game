import Duelistas from "./scripts/Config.js";
import turno from "./scripts/config_geral/turn.js";
import turnoIA from "./scripts/config_geral/turnIA.js";

let CartasJogador = [];
let CartasInimigo = [];
let campoDeBatalha = [CartasJogador, CartasInimigo]

class Game {

    async start(jogador_1, jogador_2) {
        await turno(jogador_1, CartasJogador);
        turnoIA(jogador_2, CartasInimigo);

        console.log('Cartas selecionadas:\n')
        console.log(`--- ${jogador_1.nome} ---\n`)
        campoDeBatalha[0].forEach(carta => {
            console.log(`${carta.nome}\n`)
        });
        console.log(`--- ${jogador_2.nome} ---\n`)
        campoDeBatalha[1].forEach(carta => {
            console.log(`${carta.nome}\n`)
        });

    }
}
const game = new Game();
game.start(Duelistas.User, Duelistas.Madara)