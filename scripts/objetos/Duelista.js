class Duelista {
    constructor(nome, cartas) {
        this.nome = nome;
        this.attributos = { pontos_vida: 200, chakra: 400, dano_extra: 0, veneno_extra: 0, defesa_extra: 0 };
        this.cartas = cartas;
    }
    apresentação() {
        console.log(`Oi! Meu nome é ${this.nome}.\n
            Meus atributos são:\n 
            ${JSON.stringify(this.attributos)}
            `)
    }
    selecionar(nome_carta, slot) {
        let cartaEscolhida;
        this.cartas.forEach(carta => {
            if (carta.nome == nome_carta){
                this.cartas = this.cartas.filter(cartaUnica => cartaUnica !== carta);
                try {
                this.attributos.chakra -= carta.custo_chakra;
                slot.push(carta);
                } catch (error) {
                    console.log("O erro foi no " + this.nome)
                }
                cartaEscolhida = carta;
                return cartaEscolhida;
            }
        });
        return cartaEscolhida
    }
}

export default Duelista;