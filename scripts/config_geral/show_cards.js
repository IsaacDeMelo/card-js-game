function mostrarCartas(duelista) {
    console.log(`-----Cartas do ${duelista.nome}-----`)
    duelista.cartas.forEach(carta => {
        switch (carta.tipo) {
            case ('defesa'):
                console.log(`Carta: ${carta.nome}`)
                console.log(`Custo Chakra: ${carta.custo_chakra}`)
                console.log(`-----------------------------------`)
                break
            case ('ataque'):
                console.log(`Carta: ${carta.nome}`)
                console.log(`Dano: ${carta.dano}`)
                console.log(`Custo Chakra: ${carta.custo_chakra}`)
                console.log(`-----------------------------------`)
                break
            case ('ativada'):
                console.log(`Carta: ${carta.nome}`)
                console.log(`Cura: ${carta.dano}`)
                console.log(`Custo Chakra: ${carta.custo_chakra}`)
                console.log(`-----------------------------------`)
                break

        }
    });
}

export default mostrarCartas;