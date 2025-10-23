function turnoIA(jogador, cartasInimigo) {
    let cartaEscolhida = jogador.selecionar(jogador.cartas[0].nome, cartasInimigo)
    
    if (cartaEscolhida.tipo == 'ativada'){
        turnoIA(jogador, cartasInimigo);
    } else {
        return;
    }
}

export default turnoIA;