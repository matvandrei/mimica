
/* =====================================
   MÍMICA PARTY - BANCO DE CARTAS
===================================== */

const categoriasCartas = [
    {
        nome: "Filmes e Séries",
        cor: "#2563eb",
        cartas: [
            "Homem-Aranha",
            "Batman",
            "Superman",
            "Frozen",
            "Shrek",
            "Titanic",
            "Harry Potter",
            "Rei Leão",
            "Barbie",
            "Toy Story",
            "Jurassic Park",
            "Vingadores",
            "Star Wars",
            "Piratas do Caribe",
            "Stranger Things",
            "La Casa de Papel",
            "Round 6",
            "Wandinha",
            "Missão Impossível",
            "Velozes e Furiosos",
            "De Volta para o Futuro",
            "O Máskara",
            "Esqueceram de Mim",
            "O Senhor dos Anéis",
            "Matrix",
            "Jogos Vorazes",
            "Kung Fu Panda",
            "Procurando Nemo",
            "A Era do Gelo",
            "Divertida Mente"
        ]
    },
    {
        nome: "Personagens",
        cor: "#9333ea",
        cartas: [
            "Papai Noel",
            "Palhaço",
            "Bruxa",
            "Vampiro",
            "Zumbi",
            "Pirata",
            "Ninja",
            "Astronauta",
            "Robô",
            "Princesa",
            "Sherlock Holmes",
            "Mickey Mouse",
            "Bob Esponja",
            "Mario Bros",
            "Sonic",
            "Hulk",
            "Coringa",
            "Darth Vader",
            "Chaves",
            "Chapolin Colorado",
            "Drácula",
            "Frankenstein",
            "Peter Pan",
            "Pinóquio",
            "Aladdin",
            "Gênio da Lâmpada",
            "Tarzan",
            "Robin Hood",
            "Wolverine",
            "Capitão América"
        ]
    },
    {
        nome: "Ações",
        cor: "#ea580c",
        cartas: [
            "Dormir",
            "Correr",
            "Nadar",
            "Dançar",
            "Cozinhar",
            "Chorar",
            "Dirigir",
            "Escovar os dentes",
            "Pular corda",
            "Jogar futebol",
            "Trocar um pneu",
            "Pescar",
            "Andar de bicicleta",
            "Lavar roupa",
            "Tocar guitarra",
            "Escalar uma montanha",
            "Cortar cabelo",
            "Montar uma barraca",
            "Andar de skate",
            "Fazer musculação",
            "Fugir de um cachorro",
            "Andar na corda bamba",
            "Desarmar uma bomba",
            "Trocar uma fralda",
            "Fazer uma cirurgia",
            "Procurar uma agulha",
            "Fugir de uma prisão",
            "Escapar de areia movediça",
            "Apagar um incêndio",
            "Caminhar na Lua"
        ]
    },
    {
        nome: "Animais",
        cor: "#0891b2",
        cartas: [
            "Cachorro",
            "Gato",
            "Elefante",
            "Macaco",
            "Leão",
            "Cobra",
            "Sapo",
            "Pinguim",
            "Galinha",
            "Cavalo",
            "Girafa",
            "Canguru",
            "Tubarão",
            "Jacaré",
            "Polvo",
            "Borboleta",
            "Caranguejo",
            "Morcego",
            "Urso",
            "Coelho",
            "Camaleão",
            "Ornitorrinco",
            "Bicho-preguiça",
            "Tamanduá",
            "Suricato",
            "Água-viva",
            "Lula gigante",
            "Louva-a-deus",
            "Porco-espinho",
            "Cavalo-marinho"
        ]
    },
    {
        nome: "Objetos e Situações",
        cor: "#db2777",
        cartas: [
            "Guarda-chuva",
            "Celular",
            "Televisão",
            "Cadeira",
            "Espelho",
            "Violão",
            "Geladeira",
            "Aspirador de pó",
            "Tesoura",
            "Escada",
            "Elevador quebrado",
            "Chuveiro gelado",
            "Chave perdida",
            "Controle remoto",
            "Máquina de lavar",
            "Montanha-russa",
            "Ficar preso no trânsito",
            "Ganhar na loteria",
            "Perder o ônibus",
            "Entrar na sala errada",
            "Fazer compras",
            "Esquecer a senha",
            "Quebrar o celular",
            "Ser perseguido por abelhas",
            "Pisar em um brinquedo",
            "Ficar preso no elevador",
            "Derrubar um bolo",
            "Cair em uma pegadinha",
            "Perder a mala no aeroporto",
            "Esquecer o aniversário"
        ]
    }
];


/* =====================================
   GERAR BARALHO
===================================== */

const baralhoMimica = categoriasCartas.flatMap(categoria => {

    return categoria.cartas.map((palavra, indice) => {

        let dificuldade = "Fácil";

        if (indice >= 10 && indice < 20) {
            dificuldade = "Média";
        }

        if (indice >= 20) {
            dificuldade = "Difícil";
        }

        return {
            palavra: palavra,
            categoria: categoria.nome,
            dificuldade: dificuldade,
            cor: categoria.cor
        };
    });
});
console.log("Cartas carregadas:", baralhoMimica.length);