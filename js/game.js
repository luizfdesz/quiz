/* VARIAVEIS DE CONTROLE DO NOSSO JOGO */
let perguntasFeitas = [];

$('document').ready();

telaDeCarregando();
//PERGUNTAS DO JOGO
const perguntas = [
    //PERGUNTA 0
    {
        pergunta:
            "Qual dessas linguagens não é considerada uma linguagem de programação?",
        respostas: ["PHP", "Javascript", "C++", "HTML"],
        correta: "resp3"
    },
    //PERGUNTA 1
    {
        pergunta: "Em que ano o Brasil foi descoberto?",
        respostas: ["1498", "1500", "1375", "1828"],
        correta: "resp1"
    },
    //PERGUNTA 2
    {
        pergunta: "O que significa a sigla HTML?",
        respostas: [
            "Hyper Tonto Maluco Legal",
            "Hyper Text Markup Language",
            "Hey Trade More Language",
            "Hyper Text Mark Lang"
        ],
        correta: "resp1"
    },
    //PERGUNTA 3
    {
        pergunta:
            "Quais dessas linguagens é considerada uma linguagem de marcação?",
        respostas: ["HTML", "Javascript", "C++", "PHP"],
        correta: "resp0"
    },
    //PERGUNTA 4
    {
        pergunta: "Quantas vezes o Brasil não foi para copa?",
        respostas: ["0", "2", "3", "1"],
        correta: "resp0"
    },
    //PERGUNTA 5
    {
        pergunta: "Qual é a capital da França?",
        respostas: ["Londres", "París", "Roma", "Berlim"],
        correta: "resp1"
    },
    //PERGUNTA 6
    {
        pergunta: "Quem escreveu: Dom Casmurro?",
        respostas: ["Machado de Assis", "José de Alencar", "Clarice Lispector", "Jorge Amado"],
        correta: "resp0"
    },
    //PERGUNTA 7
    {
        pergunta: "Qual é o maior oceano do mundo?",
        respostas: ["Pacífico", "Atlântico", "Índico", "Ártico"],
        correta: "resp0"
    },
    //PERGUNTA 8
    {
        pergunta: "Em que ano começou a Segunda Guerra Mundial?",
        respostas: ["1935", "1939", "1941", "1945"],
        correta: "resp1"
    },
    //PERGUNTA 9
    {
        pergunta: "Qual é o elemento químico representado pelo símbolo: Fe?",
        respostas: ["Ferro", "Flúor", "Fósforo", "Frâncio"],
        correta: "resp0"
    },
    //PERGUNTA 10
    {
        pergunta: "Quem pintou: A Noite Estrelada?",
        respostas: ["Picasso", "Van Gogh", "Monet", "Da Vinci"],
        correta: "resp1"
    },
    //PERGUNTA 11
    {
        pergunta: "Qual é o país mais populoso do mundo?",
        respostas: ["Índia", "Estados Unidos", "Brasil", "China"],
        correta: "resp3"
    },
    //PERGUNTA 12
    {
        pergunta: "Qual é a fórmula química da água?",
        respostas: ["H2O", "CO2", "O2", "NH3"],
        correta: "resp0"
    },
    //PERGUNTA 13
    {
        pergunta: "Em que continente fica o Brasil?",
        respostas: ["África", "Europa", "América do Sul", "Ásia"],
        correta: "resp2"
    },
    //PERGUNTA 14
    {
        pergunta: "Quem é o autor de: O Pequeno Príncipe?",
        respostas: ["Antoine de Saint-Exupéry", "J.K. Rowling", "Lewis Carroll", "Hans Christian Andersen"],
        correta: "resp0"
    },
    //PERGUNTA 15
    {
        pergunta: "Qual é o maior planeta do sistema solar?",
        respostas: ["Terra", "Marte", "Júpiter", "Saturno"],
        correta: "resp2"
    },
    //PERGUNTA 16
    {
        pergunta: "Qual é a moeda oficial dos Estados Unidos?",
        respostas: ["Euro", "Dólar", "Libra", "Iene"],
        correta: "resp1"
    },
    //PERGUNTA 17
    {
        pergunta: "Quem descobriu a América?",
        respostas: ["Cristóvão Colombo", "Vasco da Gama", "Fernão de Magalhães", "Pedro Álvares Cabral"],
        correta: "resp0"
    },
    //PERGUNTA 18
    {
        pergunta: "Qual é o animal terrestre mais rápido do mundo?",
        respostas: ["Leão", "Guepardo", "Cavalo", "Tigre"],
        correta: "resp1"
    },
    //PERGUNTA 19
    {
        pergunta: "Qual é a capital da Argentina?",
        respostas: ["Santiago", "Lima", "Buenos Aires", "Montevidéu"],
        correta: "resp2"
    },
];

var qtdPerguntas = perguntas.length - 1;

gerarPergunta(qtdPerguntas);

function gerarPergunta(maxPerguntas) {
    //GERAR UM NUMERO ALEATORIO
    let aleatorio = (Math.random() * maxPerguntas).toFixed();
    //CONVERTER PARA NUMERO
    aleatorio = Number(aleatorio);
    //MOSTRAR NO CONSOLE QUAL FOI A PERGUNTA SORTEADA
    console.log("A pergunta sorteado foi a: " + aleatorio);

    //VERIFICAR SE A PERGUNTA SORTEADA JÁ FOI FEITA
    if (!perguntasFeitas.includes(aleatorio)) {
        //COLOCAR COMO PERGUNTA FEITA
        perguntasFeitas.push(aleatorio);

        //PREENCHER O HTML COM OS DADOS DA QUESTAO SORTEADA
        var p_selecionada = perguntas[aleatorio].pergunta;
        console.log(p_selecionada);

        //ALIMENTAR A PERGUNTA VINDA DO SORTEIO
        $("#pergunta").html(p_selecionada);
        $("#pergunta").attr("data-indice", aleatorio);

        //COLOCAR AS RESPOSTAS
        for (var i = 0; i < 4; i++) {
            $("#resp" + i).html(perguntas[aleatorio].respostas[i]);
        }

        //EMBARALHAR AS RESPOSTAS
        var pai = $("#respostas");
        var botoes = pai.children();

        for (var i = 1; i < botoes.length; i++) {
            pai.append(botoes.eq(Math.floor(Math.random() * botoes.length)));
        }
    } else {
        //SE A PERGUNTA JÁ FOI FEITA
        console.log("A pergunta já foi feita. Sorteando novamente...");
        if (perguntasFeitas.length < qtdPerguntas + 1) {
            return gerarPergunta(maxPerguntas);
        } else {
            console.log("Abacabaram as perguntas!");
            clearInterval(tempo);
            $('#segundosParaResponder').html("");
            $("#quiz").addClass("oculto");
            $("#mensagem").html("Parabéns você venceu. Acertou todas as perguntas!");
            $("#status").removeClass("oculto");
        }
    }
}

$(".resposta").click(function () {
    if ($("#quiz").attr("data-status") !== "travado") {
        //PERCORRER TODAS AS RESPOSTAS E DESMARCAR A CLASSE SELECIONADA
        resetaBotoes();

        //ADICIONAR A CLASSE SELECIONADA
        $(this).addClass("selecionada");
    }
});

$("#confirm").click(function () {
    //PEGAR O INDICE DA PERGUNTA
    var indice = $("#pergunta").attr("data-indice");

    //QUAL É A RESPOSTA CERTA
    var respCerta = perguntas[indice].correta;

    //QUAL FOI A RESPOSTA QUE O USUARIO SELECIONOU
    $(".resposta").each(function () {
        if ($(this).hasClass("selecionada")) {
            var respostaEscolhida = $(this).attr("id");

            if (respCerta == respostaEscolhida) {
                console.log("Aceeertou Miseraveeee!");
                proximaPergunta();
            } else {
                console.log("Errrrroooooooou!");
                $("#quiz").attr("data-status", "travado");
                $("#confirm").addClass("oculto");
                $("#" + respCerta).addClass("correta");
                $("#" + respostaEscolhida).removeClass("selecionada");
                $("#" + respostaEscolhida).addClass("errada");

                //4 segundos para dar game over
                setTimeout(function () {
                    gameOver();
                }, 4000);
            }
        }
    });
});

function newGame() {
    $("#confirm").removeClass("oculto");
    $("#quiz").attr("data-status", "ok");
    perguntasFeitas = [];
    resetaBotoes();
    gerarPergunta(qtdPerguntas);
    $("#quiz").removeClass("oculto");
    $("#status").addClass("oculto");
}

function proximaPergunta() {
    clearInterval(tempo);
    $('#segundosParaResponder').html("60");
    contagemRegressiva();
    resetaBotoes();
    gerarPergunta(qtdPerguntas);
}

function resetaBotoes() {
    //PERCORRER TODAS AS RESPOSTAS E DESMARCAR A CLASSE SELECIONADA
    $(".resposta").each(function () {
        if ($(this).hasClass("selecionada")) {
            $(this).removeClass("selecionada");
        }
        if ($(this).hasClass("correta")) {
            $(this).removeClass("correta");
        }
        if ($(this).hasClass("errada")) {
            $(this).removeClass("errada");
        }
    });
}

function gameOver() {
    $("#quiz").addClass("oculto");
    $("#mensagem").html("Game Over!");
    $("#status").removeClass("oculto");
}

$("#novoJogo").click(function () {
    newGame();
    $('#segundosParaResponder').html("60");
    contagemRegressiva();
});

function contagemRegressiva() {


    tempo = setInterval(() => {
        var contagem = $('#segundosParaResponder').html();
        var soma = contagem - 1;
        if (soma <= 0) {
            clearInterval(tempo);
            $('#segundosParaResponder').html("");
            gameOver();
        } else {
            $('#segundosParaResponder').html(soma);
        }
    }, 1000);

}

$('#pularPergunta').click(function () {
    const pularAPergunta = $('#pularPergunta');
    console.log("Aceeertou Miseraveeee!");
    proximaPergunta();
    pularAPergunta.addClass('tirar');
});
function telaDeCarregando() {
    const telaCarregando = $('.telaDeCarregamento');
    const telaJogavel = $('.telaDoJogo');
    setTimeout(() => {
        telaCarregando.addClass('tirar');
        telaCarregando.removeClass('mostrar');
        telaJogavel.addClass('mostrar');
        telaJogavel.removeClass('tirar');
        $("body").addClass('jogando');
        $("body").removeClass('carregandu');
        contagemRegressiva();
    }, 4000);
}