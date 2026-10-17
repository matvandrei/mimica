

/* =====================================

   MÍMICA PARTY - SCRIPT PRINCIPAL

===================================== */



console.log("Mímica Party iniciado!");





/* =====================================

   ELEMENTOS DO HTML

===================================== */



const tabuleiro = document.getElementById("tabuleiro");

const listaEquipes = document.getElementById("lista-equipes");

const nomeEquipeAtual = document.getElementById("nome-equipe-atual");

const numeroRodada = document.getElementById("numero-rodada");

const mensagemTurno = document.getElementById("mensagem-turno");



const botaoNovaCarta = document.getElementById("nova-carta");

const botaoRevelar = document.getElementById("revelar-carta");



const palavraCarta = document.getElementById("palavra-carta");

const categoriaCarta = document.getElementById("categoria-carta");

const dificuldadeCarta = document.getElementById("dificuldade-carta");

const elementoCarta = document.getElementById("carta");





/* =====================================

   CONFIGURAÇÕES DO TABULEIRO

===================================== */



const TOTAL_CASAS = 40;

// O tabuleiro visual agora utiliza uma grade de 9 colunas por 8 linhas.



const categorias = [

    { nome: "filmes", icone: "🎬" },

    { nome: "personagens", icone: "🎭" },

    { nome: "acoes", icone: "🏃" },

    { nome: "animais", icone: "🐾" },

    { nome: "objetos", icone: "📦" }

];



const equipes = [

    {

        nome: "Equipe Roxa",

        cor: "#a855f7",

        posicao: 0

    },

    {

        nome: "Equipe Azul",

        cor: "#3b82f6",

        posicao: 0

    },

    {

        nome: "Equipe Vermelha",

        cor: "#ef4444",

        posicao: 0

    },

    {

        nome: "Equipe Verde",

        cor: "#22c55e",

        posicao: 0

    }

];



let equipeAtual = 0;

let rodada = 1;

let faseTurno = "aguardandoCarta";

let partidaIniciada = false;



/* =====================================

   CRIAR TABULEIRO

===================================== */



function posicaoVisualDaCasa(indice) {
    // Quatro faixas horizontais, conectadas pelas curvas das extremidades.
    // As 40 casas formam um único caminho, sem atalhos.
    if (indice <= 8)  return { linha: 1, coluna: indice + 1 };
    if (indice === 9) return { linha: 2, coluna: 9 };
    if (indice <= 18) return { linha: 3, coluna: 19 - indice };
    if (indice === 19) return { linha: 4, coluna: 1 };
    if (indice <= 28) return { linha: 5, coluna: indice - 19 };
    if (indice === 29) return { linha: 6, coluna: 9 };
    if (indice <= 38) return { linha: 7, coluna: 39 - indice };
    return { linha: 8, coluna: 1 };
}

function criarTabuleiro() {
    tabuleiro.replaceChildren();

    for (let i = 0; i < TOTAL_CASAS; i++) {
        const casa = document.createElement("div");
        const categoria = categorias[i % categorias.length];
        const { linha, coluna } = posicaoVisualDaCasa(i);

        casa.classList.add("casa");
        casa.dataset.posicao = i;
        casa.style.gridRow = String(linha);
        casa.style.gridColumn = String(coluna);

        const numero = document.createElement("span");
        numero.className = "casa-numero";

        const icone = document.createElement("span");
        icone.className = "casa-icone";

        if (i === 0) {
            casa.classList.add("inicio");
            numero.textContent = "🚩";
            icone.textContent = "INÍCIO";
        } else if (i === TOTAL_CASAS - 1) {
            casa.classList.add("fim");
            numero.textContent = "🏆";
            icone.textContent = "FIM";
        } else {
            casa.classList.add(categoria.nome);
            numero.textContent = String(i + 1);
            icone.textContent = categoria.icone;
        }

        if ([9, 19, 29].includes(i)) {
            casa.classList.add("curva");
        }

        casa.setAttribute("aria-label",
            i === 0 ? "Casa 1, início" :
            i === TOTAL_CASAS - 1 ? "Casa 40, chegada" :
            `Casa ${i + 1}, ${categoria.nome}`
        );

        const pecas = document.createElement("div");
        pecas.className = "pecas-casa";

        casa.append(numero, icone, pecas);
        tabuleiro.appendChild(casa);
    }

    atualizarPecas();
}


/* =====================================

   ATUALIZAR PEÇAS

===================================== */



function atualizarPecas() {
    tabuleiro.querySelectorAll(".pecas-casa").forEach(container => {
        container.replaceChildren();
    });

    tabuleiro.querySelectorAll(".casa-atual").forEach(casa => {
        casa.classList.remove("casa-atual");
    });

    equipes.forEach((equipe, indice) => {
        const casa = tabuleiro.querySelector(
            `[data-posicao="${equipe.posicao}"]`
        );
        if (!casa) return;

        const peca = document.createElement("span");
        peca.classList.add("peca");
        peca.style.backgroundColor = equipe.cor;
        peca.title = equipe.nome;
        peca.setAttribute("aria-label", equipe.nome);

        if (indice === equipeAtual) {
            peca.classList.add("peca-ativa");
            casa.classList.add("casa-atual");
        }

        casa.querySelector(".pecas-casa").appendChild(peca);
    });

    atualizarEquipes();
}


/* =====================================

   ATUALIZAR EQUIPES

===================================== */



function atualizarEquipes() {



    listaEquipes.innerHTML = "";



    equipes.forEach((equipe, indice) => {



        const elemento = document.createElement("div");



        elemento.classList.add("equipe");

        elemento.style.borderLeftColor = equipe.cor;



        if (indice === equipeAtual) {

            elemento.classList.add("ativa");

        }



        const titulo = document.createElement("h3");

        titulo.textContent = equipe.nome;



        const posicao = document.createElement("p");

        posicao.textContent = `Casa: ${equipe.posicao + 1}`;



        elemento.appendChild(titulo);

        elemento.appendChild(posicao);



        if (indice === equipeAtual) {



            const aviso = document.createElement("small");

            aviso.textContent = "● Vez da equipe";



            elemento.appendChild(aviso);

        }



        listaEquipes.appendChild(elemento);

    });



    nomeEquipeAtual.textContent = equipes[equipeAtual].nome;

    nomeEquipeAtual.style.color = equipes[equipeAtual].cor;



    numeroRodada.textContent = `Rodada ${rodada}`;

}





/* =====================================

   MOVIMENTAR EQUIPE

===================================== */



async function moverEquipe(passos) {
    const equipe = equipes[equipeAtual];

    if (!Number.isInteger(passos) || passos < 1 || passos > 6) {
        return false;
    }

    const destino = Math.min(equipe.posicao + passos, TOTAL_CASAS - 1);
    const movimentoReduzido = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
    ).matches ?? false;

    // Uma casa por vez; o turno continua bloqueado durante a animação.
    while (equipe.posicao < destino) {
        equipe.posicao++;
        atualizarPecas();

        mensagemTurno.textContent =
            `${equipe.nome} avançando: casa ${equipe.posicao + 1} de ${TOTAL_CASAS}`;

        if (!movimentoReduzido) {
            await new Promise(resolve => setTimeout(resolve, 310));
        }
    }

    if (equipe.posicao === TOTAL_CASAS - 1) {
        mensagemTurno.textContent = `🏆 ${equipe.nome} venceu a partida!`;
        return true;
    }

    return false;
}


/* =====================================

   PRÓXIMA EQUIPE

===================================== */



function proximaEquipe() {



    equipeAtual++;



    if (equipeAtual >= equipes.length) {

        equipeAtual = 0;

        rodada++;

    }



    mensagemTurno.textContent =

        "Sorteie uma carta para começar!";



    atualizarPecas();

}





/* =====================================

   SISTEMA DE CARTAS

===================================== */



let cartaAtual = null;

let cartasDisponiveis = [];





/* =====================================

   EMBARALHAR CARTAS

===================================== */



function embaralharCartas() {



    cartasDisponiveis = [...baralhoMimica];



    for (let i = cartasDisponiveis.length - 1; i > 0; i--) {



        const j = Math.floor(Math.random() * (i + 1));



        [cartasDisponiveis[i], cartasDisponiveis[j]] =

            [cartasDisponiveis[j], cartasDisponiveis[i]];

    }



    console.log("Baralho embaralhado!");

}





/* =====================================

   SORTEAR CARTA

===================================== */



function sortearCarta() {

    if (faseTurno !== "aguardandoCarta") return;

    partidaIniciada = true;

    if (cartasDisponiveis.length === 0) {

        embaralharCartas();

    }



    cartaAtual = cartasDisponiveis.pop();



    palavraCarta.textContent = "???";



    categoriaCarta.textContent = cartaAtual.categoria;



    dificuldadeCarta.textContent =

        `Dificuldade: ${cartaAtual.dificuldade}`;



    elementoCarta.style.background = cartaAtual.cor;



    elementoCarta.classList.remove("revelada");



    botaoRevelar.disabled = false;



    mensagemTurno.textContent =

        "Carta sorteada! Revele quando estiver preparado.";



    faseTurno = "cartaOculta";

    atualizarBotoesRodada();

}





/* =====================================

   REVELAR CARTA

===================================== */



function revelarCarta() {

    if (faseTurno !== "cartaOculta") return;

    if (!cartaAtual) return;



    palavraCarta.textContent = cartaAtual.palavra;



    elementoCarta.classList.remove("revelada");



    void elementoCarta.offsetWidth;



    elementoCarta.classList.add("revelada");



    botaoRevelar.disabled = true;



    mensagemTurno.textContent =

        "Faça a mímica! Inicie o cronômetro.";



    faseTurno = "pronto";

    atualizarBotoesRodada();

}





/* =====================================

   EVENTOS

===================================== */



botaoNovaCarta.addEventListener("click", sortearCarta);



botaoRevelar.addEventListener("click", revelarCarta);





/* =====================================

   INICIALIZAÇÃO DO JOGO

===================================== */



function iniciarJogo() {



    criarTabuleiro();



    embaralharCartas();



    mensagemTurno.textContent =

        "Sorteie uma carta para começar!";



    console.log("Tabuleiro criado:", TOTAL_CASAS, "casas");

    console.log("Equipes carregadas:", equipes.length);

    console.log("Cartas disponíveis:", cartasDisponiveis.length);

    console.log("Mímica Party pronto!");

}



iniciarJogo();





/* =====================================

   MÍMICA PARTY - CONTROLE DE RODADAS

===================================== */



// Elementos do cronômetro

const botaoIniciar = document.getElementById("iniciar-tempo");

const botaoPausar = document.getElementById("pausar-tempo");

const botaoReiniciar = document.getElementById("reiniciar-tempo");



const elementoTempo = document.getElementById("tempo");

const circuloTempo = document.querySelector(".cronometro");



// Botões da rodada

const botaoAcertou = document.getElementById("acertou");

const botaoErrou = document.getElementById("errou");

const botaoDado = document.getElementById("lancar-dado");



// Dado e histórico

const resultadoDado = document.getElementById("resultado-dado");

const elementoDado = document.getElementById("dado");

const listaHistorico = document.getElementById("lista-historico");



const TEMPO_MAXIMO = 60;



let tempoRestante = TEMPO_MAXIMO;

let temporizador = null;





/* =====================================

   ATUALIZAR BOTÕES

===================================== */



function atualizarBotoesRodada() {



    botaoNovaCarta.disabled =

        faseTurno !== "aguardandoCarta";



    botaoRevelar.disabled =

        faseTurno !== "cartaOculta";



    botaoIniciar.disabled =

        !["pronto", "pausado"].includes(faseTurno);



    botaoPausar.disabled =

        faseTurno !== "executando";



    botaoReiniciar.disabled =

        !["pronto", "pausado"].includes(faseTurno);



    botaoAcertou.disabled =

        faseTurno !== "executando";



    botaoErrou.disabled =

        faseTurno !== "executando";



    botaoDado.disabled =

        faseTurno !== "aguardandoDado";

}





/* =====================================

   ATUALIZAR CRONÔMETRO

===================================== */



function atualizarTempo() {



    const minutos = Math.floor(tempoRestante / 60);

    const segundos = tempoRestante % 60;



    elementoTempo.textContent =

        `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;



    // Progresso circular do cronômetro

    const progresso =

        (tempoRestante / TEMPO_MAXIMO) * 100;



    const cor = tempoRestante <= 10

        ? "#ef4444"

        : "#8b5cf6";



    circuloTempo.style.background = `

        radial-gradient(

            circle at center,

            #111a38 66%,

            transparent 68%

        ),

        conic-gradient(

            ${cor} ${progresso}%,

            #2d3565 ${progresso}%

        )

    `;

}





/* =====================================

   PARAR CRONÔMETRO

===================================== */



function pararCronometro() {



    clearInterval(temporizador);

    temporizador = null;

}





/* =====================================

   REINICIAR CRONÔMETRO

===================================== */



function reiniciarCronometro() {



    pararCronometro();



    tempoRestante = TEMPO_MAXIMO;



    atualizarTempo();

}





/* =====================================

   INICIAR CRONÔMETRO

===================================== */



function iniciarCronometro() {



    if (!["pronto", "pausado"].includes(faseTurno)) {

        return;

    }



    if (temporizador !== null) return;



    faseTurno = "executando";



    mensagemTurno.textContent =

        "🎭 A mímica começou!";



    atualizarBotoesRodada();



    temporizador = setInterval(() => {



        tempoRestante--;



        atualizarTempo();



        if (tempoRestante <= 0) {



            pararCronometro();



            registrarErro("Tempo esgotado!");

        }



    }, 1000);

}





/* =====================================

   PAUSAR CRONÔMETRO

===================================== */



function pausarCronometro() {



    if (faseTurno !== "executando") return;



    pararCronometro();



    faseTurno = "pausado";



    mensagemTurno.textContent =

        "⏸️ Cronômetro pausado.";



    atualizarBotoesRodada();

}





/* =====================================

   HISTÓRICO

===================================== */



function registrarAcao(texto) {



    const item = document.createElement("li");



    item.textContent = texto;



    listaHistorico.prepend(item);

}





/* =====================================

   LIMPAR CARTA

===================================== */



function limparCarta() {



    cartaAtual = null;



    palavraCarta.textContent = "???";



    categoriaCarta.textContent =

        "Carta surpresa";



    dificuldadeCarta.textContent =

        "Dificuldade: ???";



    elementoCarta.style.background = "";



    elementoCarta.classList.remove("revelada");

}





/* =====================================

   PREPARAR PRÓXIMA RODADA

===================================== */



function prepararProximaRodada() {



    proximaEquipe();



    limparCarta();



    reiniciarCronometro();



    resultadoDado.textContent = "?";



    faseTurno = "aguardandoCarta";



    atualizarBotoesRodada();

}





/* =====================================

   REGISTRAR ACERTO

===================================== */



function registrarAcerto() {



    if (faseTurno !== "executando") {

        return;

    }



    pararCronometro();



    faseTurno = "aguardandoDado";



    mensagemTurno.textContent =

        "✅ Acertou! Lance o dado para avançar.";



    atualizarBotoesRodada();

}





/* =====================================

   REGISTRAR ERRO

===================================== */



function registrarErro(

    motivo = "Não acertou a mímica."

) {



    if (faseTurno !== "executando") {

        return;

    }



    pararCronometro();



    const nome = equipes[equipeAtual].nome;



    registrarAcao(`❌ ${nome}: ${motivo}`);



    prepararProximaRodada();

}





/* =====================================

   LANÇAR DADO

===================================== */



function lancarDado() {



    if (faseTurno !== "aguardandoDado") {

        return;

    }



    // Bloquear novo lançamento

    faseTurno = "rolandoDado";



    atualizarBotoesRodada();



    resultadoDado.textContent = "?";



    elementoDado.classList.remove("rolando");



    void elementoDado.offsetWidth;



    elementoDado.classList.add("rolando");



    setTimeout(async () => {



        const numero =

            Math.floor(Math.random() * 6) + 1;



        resultadoDado.textContent = numero;



        const nome = equipes[equipeAtual].nome;



        const venceu = await moverEquipe(numero);



        registrarAcao(

            `✅ ${nome} acertou e avançou ${numero} casas.`

        );



        elementoDado.classList.remove("rolando");



        if (venceu) {



            faseTurno = "finalizado";



            registrarAcao(

                `🏆 ${nome} venceu a partida!`

            );



            atualizarBotoesRodada();



            return;

        }



        prepararProximaRodada();



    }, 700);

}





/* =====================================

   EVENTOS DOS BOTÕES

===================================== */



botaoIniciar.addEventListener(

    "click",

    iniciarCronometro

);



botaoPausar.addEventListener(

    "click",

    pausarCronometro

);



botaoReiniciar.addEventListener("click", () => {



    if (!["pronto", "pausado"].includes(faseTurno)) {

        return;

    }



    reiniciarCronometro();



    faseTurno = "pronto";



    mensagemTurno.textContent =

        "Cronômetro reiniciado. Pronto para começar!";



    atualizarBotoesRodada();

});



botaoAcertou.addEventListener(

    "click",

    registrarAcerto

);



botaoErrou.addEventListener("click", () => {

    registrarErro();

});



botaoDado.addEventListener(

    "click",

    lancarDado

);





/* =====================================

   INICIALIZAR SISTEMA

===================================== */



atualizarTempo();



atualizarBotoesRodada();



console.log("Sistema de rodadas carregado!");

/* =====================================
   EDITOR DE EQUIPES
===================================== */

const modalEquipes = document.getElementById("modal-equipes");
const camposEquipes = document.getElementById("campos-equipes");
const formEquipes = document.getElementById("form-equipes");
const botaoAdicionarEquipe = document.getElementById("adicionar-equipe");
const botaoEditarEquipes = document.getElementById("editar-equipes");
const botaoAdicionarEditor = document.getElementById("adicionar-equipe-editor");
const botaoFecharEditor = document.getElementById("fechar-editor-equipes");
const botaoCancelarEditor = document.getElementById("cancelar-editor-equipes");
const avisoEditor = document.getElementById("aviso-editor-equipes");

const CORES_EQUIPES = [
    "#a855f7", "#3b82f6", "#ef4444",
    "#22c55e", "#eab308", "#f97316"
];

const MIN_EQUIPES = 2;
const MAX_EQUIPES = 6;

// Só inicializa o editor se todos os elementos do HTML estiverem presentes.
const elementosEditor = [
    modalEquipes, camposEquipes, formEquipes, botaoAdicionarEquipe,
    botaoEditarEquipes, botaoAdicionarEditor, botaoFecharEditor,
    botaoCancelarEditor, avisoEditor
];

if (elementosEditor.some(elemento => !elemento)) {
    console.warn(
        "Editor de equipes: faltam elementos no index.html. " +
        "Confira o modal com id='modal-equipes' e seus campos/botões."
    );
} else {
    let equipesEdicao = [];
    let focoAntesModal = null;

    function lerCamposEquipes() {
        const linhas = camposEquipes.querySelectorAll(".linha-edicao-equipe");

        equipesEdicao = Array.from(linhas, linha => ({
            nome: linha.querySelector('input[type="text"]').value,
            cor: linha.querySelector('input[type="color"]').value
        }));
    }

    function renderizarEditorEquipes() {
        camposEquipes.replaceChildren();
        avisoEditor.textContent = "";

        equipesEdicao.forEach((equipe, indice) => {
            const linha = document.createElement("div");
            linha.className = "linha-edicao-equipe";

            const campoNome = document.createElement("div");
            campoNome.className = "campo-nome-equipe";

            const nomeLabel = document.createElement("label");
            nomeLabel.textContent = `Equipe ${indice + 1}`;
            nomeLabel.htmlFor = `nome-editor-${indice}`;

            const nomeInput = document.createElement("input");
            nomeInput.type = "text";
            nomeInput.id = nomeLabel.htmlFor;
            nomeInput.maxLength = 24;
            nomeInput.required = true;
            nomeInput.value = equipe.nome;
            campoNome.append(nomeLabel, nomeInput);

            const campoCor = document.createElement("div");
            campoCor.className = "campo-cor-equipe";

            const corLabel = document.createElement("label");
            corLabel.textContent = "Cor";
            corLabel.htmlFor = `cor-editor-${indice}`;

            const corInput = document.createElement("input");
            corInput.type = "color";
            corInput.id = corLabel.htmlFor;
            corInput.value = equipe.cor;
            campoCor.append(corLabel, corInput);

            const remover = document.createElement("button");
            remover.type = "button";
            remover.className = "remover-equipe-editor";
            remover.textContent = "✕";
            remover.title = `Remover equipe ${indice + 1}`;
            remover.disabled = equipesEdicao.length <= MIN_EQUIPES;

            remover.addEventListener("click", () => {
                lerCamposEquipes();
                equipesEdicao.splice(indice, 1);
                renderizarEditorEquipes();
            });

            linha.append(campoNome, campoCor, remover);
            camposEquipes.appendChild(linha);
        });

        botaoAdicionarEditor.disabled = equipesEdicao.length >= MAX_EQUIPES;
    }

    function adicionarEquipeEdicao() {
        lerCamposEquipes();
        if (equipesEdicao.length >= MAX_EQUIPES) return;

        const coresEmUso = new Set(equipesEdicao.map(e => e.cor.toLowerCase()));
        const corLivre = CORES_EQUIPES.find(cor => !coresEmUso.has(cor));

        let numero = 1;
        const nomes = new Set(equipesEdicao.map(e => e.nome.trim().toLowerCase()));
        while (nomes.has(`equipe ${numero}`)) numero++;

        equipesEdicao.push({
            nome: `Equipe ${numero}`,
            cor: corLivre || "#ffffff"
        });
        renderizarEditorEquipes();
    }

    function abrirEditorEquipes(adicionar = false) {
        if (partidaIniciada) {
            alert("As equipes só podem ser alteradas antes da primeira carta. " +
                  "Recarregue a página para iniciar uma nova partida.");
            return;
        }

        focoAntesModal = document.activeElement;
        equipesEdicao = equipes.map(e => ({ nome: e.nome, cor: e.cor }));

        modalEquipes.hidden = false;
        renderizarEditorEquipes();

        if (adicionar) adicionarEquipeEdicao();
        camposEquipes.querySelector("input")?.focus();
    }

    function fecharEditorEquipes() {
        modalEquipes.hidden = true;
        equipesEdicao = [];
        focoAntesModal?.focus();
    }

    function salvarEquipes(evento) {
        evento.preventDefault();
        if (partidaIniciada) return;

        lerCamposEquipes();
        const nomes = equipesEdicao.map(e => e.nome.trim());
        const nomesNormalizados = nomes.map(nome => nome.toLocaleLowerCase("pt-BR"));
        const cores = equipesEdicao.map(e => e.cor.toLowerCase());

        if (nomes.length < MIN_EQUIPES || nomes.length > MAX_EQUIPES) {
            avisoEditor.textContent = "Escolha entre 2 e 6 equipes.";
            return;
        }
        if (nomes.some(nome => !nome)) {
            avisoEditor.textContent = "Todas as equipes precisam de um nome.";
            return;
        }
        if (new Set(nomesNormalizados).size !== nomes.length) {
            avisoEditor.textContent = "Use nomes diferentes para cada equipe.";
            return;
        }
        if (new Set(cores).size !== cores.length) {
            avisoEditor.textContent = "Use cores diferentes para cada equipe.";
            return;
        }

        equipes.splice(
            0, equipes.length,
            ...equipesEdicao.map((e, i) => ({
                nome: nomes[i],
                cor: e.cor,
                posicao: 0
            }))
        );

        equipeAtual = 0;
        rodada = 1;
        atualizarPecas();
        mensagemTurno.textContent =
            "Equipes configuradas! Sorteie uma carta para começar.";
        fecharEditorEquipes();

        console.log("Equipes configuradas:", equipes.length);
    }

    botaoEditarEquipes.addEventListener("click", () => abrirEditorEquipes());
    botaoAdicionarEquipe.addEventListener("click", () => abrirEditorEquipes(true));
    botaoAdicionarEditor.addEventListener("click", adicionarEquipeEdicao);
    botaoFecharEditor.addEventListener("click", fecharEditorEquipes);
    botaoCancelarEditor.addEventListener("click", fecharEditorEquipes);
    formEquipes.addEventListener("submit", salvarEquipes);

    modalEquipes.addEventListener("click", evento => {
        if (evento.target === modalEquipes) fecharEditorEquipes();
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && !modalEquipes.hidden) {
            fecharEditorEquipes();
        }
    });

    console.log("Editor de equipes carregado!");
}
