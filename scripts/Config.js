import Duelista from "./objetos/Duelista.js";
import Carta from "./objetos/Carta.js";

// Configuração das Cartas
const kunais = new Carta('Kunais', 'ataque', 1, 100, 0);
const bola_de_fogo = new Carta('Bola de Fogo', 'ataque', 2, 50, 50);
const defesa_comum = new Carta('Defesa Comum', 'defesa', 1, 0, 0);
const defesa_susanoo = new Carta('Defesa Susanoo', 'defesa', 3, 0, 100);
const cura_chakra = new Carta('Cura de Chakra', 'ativada', 0, 100, 50);

// Configuração dos Jogadores
const User = new Duelista("Isaac", [kunais, defesa_comum, cura_chakra]);
const Madara = new Duelista("Madara", [cura_chakra, bola_de_fogo, defesa_susanoo]);

const Duelistas = {User, Madara}

export default Duelistas;