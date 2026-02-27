class Personagem {
    #vida;
    nome;
    poderDeAtaque;

    //métodos
    constructor(nome, poderDeAtaque, vidaInicial) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = vidaInicial;
    }

    receberDano(valor) {
        this.#vida -= valor;
        if (this.#vida < 0) {
            this.#vida = 0;
        }
    }

    exibirStatus() {
        if (this.#vida > 0) {
            console.log(`${this.nome} está com ${this.#vida} de HP de vida!`);
        } else {
            console.log(`${this.nome} foi derrubado!`);
        }
    }
}

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, vidaInicial, forcaFisica) {
        super(nome, poderDeAtaque, vidaInicial);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;
        console.log(`${this.nome} deu uma machadada em ${alvo.nome}, ocasionando ${dano} de dano!`);
        alvo.receberDano(dano);
    }
}

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, vidaInicial, poderMagico) {
        super(nome, poderDeAtaque, vidaInicial);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.poderMagico * 2;
        console.log(`${this.nome} jogou uma magia em ${alvo.nome}, ocasionando ${dano} de dano!`);
        alvo.receberDano(dano);
    }
}

const guerreiro = new Guerreiro('Atlas', 10, 135, 28);
const mago = new Mago('Jonas', 16, 70, 32);

console.log('----- Luta entre eles -----');
guerreiro.exibirStatus();
mago.exibirStatus();
console.log('---------------------------------');

guerreiro.atacar(mago);
mago.exibirStatus();

console.log();

mago.atacar(guerreiro);
guerreiro.exibirStatus();

console.log();
console.log('------- FIM DA LUTA -------');
guerreiro.exibirStatus();
mago.exibirStatus();
