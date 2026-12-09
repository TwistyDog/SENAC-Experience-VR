/*
 * SENAC EXPERIENCE VR
 * Sistema de quizzes - Desenvolvimento de Sistemas
 */

// ======================================
// DADOS DAS UNIDADES CURRICULARES
// ======================================

const unidades = [

    {
        id: 1,
        titulo: "Levantamento de requisitos",
        descricao: "Entenda as necessidades antes de começar a desenvolver um sistema.",
        emoji: "📋",
        imagem: "../img/quiz/requisitos.jpg",

        explicacao:
            "Você aprenderá a conversar com clientes e usuários, identificar problemas e levantar requisitos para definir o que uma aplicação precisa realizar.",

        aprendizado:
            "O levantamento de requisitos ajuda a transformar uma necessidade real em funcionalidades que poderão ser desenvolvidas por uma equipe de tecnologia.",

        perguntas: [

            {
                pergunta: "Qual é o principal objetivo do levantamento de requisitos?",

                alternativas: [
                    "Escolher as cores da aplicação.",
                    "Identificar as necessidades e funcionalidades do sistema.",
                    "Instalar o sistema operacional.",
                    "Comprar equipamentos de informática."
                ],

                correta: 1,

                explicacao:
                    "Correto! Antes de desenvolver uma aplicação, é necessário compreender o que o usuário precisa."
            },

            {
                pergunta: "Quem pode fornecer informações importantes para o levantamento de requisitos?",

                alternativas: [
                    "Somente o programador.",
                    "Apenas o responsável pelo banco de dados.",
                    "Clientes, usuários e pessoas envolvidas no projeto.",
                    "Somente o fabricante do computador."
                ],

                correta: 2,

                explicacao:
                    "Correto! Os usuários e responsáveis pelo projeto ajudam a definir as necessidades da aplicação."
            }

        ]
    },

    {
        id: 2,
        titulo: "Gestão de projetos de TI",
        descricao: "Aprenda a organizar tarefas, prazos e atividades de projetos tecnológicos.",
        emoji: "📊",
        imagem: "../img/quiz/gestao.jpg",

        explicacao:
            "Você aprenderá a auxiliar no planejamento e acompanhamento de projetos de Tecnologia da Informação, organizando atividades, prazos e recursos para que uma equipe consiga desenvolver uma solução.",

        aprendizado:
            "A gestão de projetos permite acompanhar o andamento do trabalho, distribuir tarefas e identificar problemas antes que comprometam a entrega.",

        perguntas: [

            {
                pergunta: "Qual é a finalidade da gestão de projetos de TI?",

                alternativas: [
                    "Organizar atividades, prazos e recursos.",
                    "Criar somente imagens para sites.",
                    "Substituir todos os programadores.",
                    "Impedir alterações no sistema."
                ],

                correta: 0,

                explicacao:
                    "Correto! A gestão ajuda a organizar o desenvolvimento e acompanhar os resultados."
            },

            {
                pergunta: "Para que serve um cronograma de projeto?",

                alternativas: [
                    "Armazenar senhas.",
                    "Definir as cores da interface.",
                    "Organizar as etapas e os prazos das atividades.",
                    "Executar códigos automaticamente."
                ],

                correta: 2,

                explicacao:
                    "Correto! O cronograma permite acompanhar quando cada atividade deverá ser realizada."
            }

        ]
    },

    {
        id: 3,
        titulo: "Programação orientada a objetos",
        descricao: "Conheça os conceitos de classes, objetos, atributos e métodos.",
        emoji: "💻",
        imagem: "../img/quiz/poo.jpg",

        explicacao:
            "Você desenvolverá aplicações utilizando Programação Orientada a Objetos (POO), organizando o código por meio de classes e objetos, com atributos e métodos que representam características e comportamentos.",

        aprendizado:
            "A POO permite estruturar sistemas de maneira organizada, facilitando a reutilização de código, a manutenção e a evolução das aplicações.",

        perguntas: [

            {
                pergunta: "Na programação orientada a objetos, o que é uma classe?",

                alternativas: [
                    "Um tipo de banco de dados.",
                    "Um modelo utilizado para criar objetos.",
                    "Um programa de edição de imagens.",
                    "Um componente físico do computador."
                ],

                correta: 1,

                explicacao:
                    "Correto! A classe funciona como um modelo que define atributos e métodos dos objetos."
            },

            {
                pergunta: "O que são atributos de um objeto?",

                alternativas: [
                    "As características ou propriedades de um objeto.",
                    "Os erros encontrados no código.",
                    "Os arquivos do sistema operacional.",
                    "Os comandos utilizados para desligar o computador."
                ],

                correta: 0,

                explicacao:
                    "Correto! Atributos representam informações de um objeto, como nome, idade ou preço."
            }

        ]
    },

    {
        id: 4,
        titulo: "Design de interação e UI/UX",
        descricao: "Descubra como desenvolver experiências digitais intuitivas.",
        emoji: "🎨",
        imagem: "../img/quiz/ui-ux.jpg",

        explicacao:
            "Você aprenderá a planejar interfaces e interações para diferentes plataformas, considerando a experiência do usuário, a facilidade de navegação, a acessibilidade e a organização visual.",

        aprendizado:
            "UI está relacionada à interface visual, enquanto UX considera a experiência geral de utilização de um produto ou serviço digital.",

        perguntas: [

            {
                pergunta: "O que significa UX?",

                alternativas: [
                    "User Extension.",
                    "Universal XML.",
                    "User Experience.",
                    "User Execution."
                ],

                correta: 2,

                explicacao:
                    "Correto! UX significa User Experience, ou experiência do usuário."
            },

            {
                pergunta: "Qual é uma característica de uma boa interface?",

                alternativas: [
                    "Dificultar a navegação.",
                    "Utilizar informações sem organização.",
                    "Esconder as funções principais.",
                    "Facilitar a compreensão e utilização pelo usuário."
                ],

                correta: 3,

                explicacao:
                    "Correto! Uma boa interface facilita a interação e permite que o usuário encontre o que precisa."
            }

        ]
    },

    {
        id: 5,
        titulo: "Desenvolvimento Front-End",
        descricao: "Construa interfaces e elementos visuais para aplicações web.",
        emoji: "🌐",
        imagem: "../img/quiz/frontend.jpg",

        explicacao:
            "Você aprenderá a desenvolver e organizar interfaces web utilizando tecnologias como HTML, CSS e JavaScript, criando páginas, componentes e interações com as quais os usuários poderão interagir.",

        aprendizado:
            "HTML estrutura o conteúdo, CSS define a apresentação visual e JavaScript permite implementar comportamentos e funcionalidades interativas.",

        perguntas: [

            {
                pergunta: "Qual tecnologia é responsável pela estrutura de uma página HTML?",

                alternativas: [
                    "HTML.",
                    "CSS.",
                    "MySQL.",
                    "Photoshop."
                ],

                correta: 0,

                explicacao:
                    "Correto! HTML organiza os elementos e o conteúdo da página."
            },

            {
                pergunta: "Qual é a principal função do CSS?",

                alternativas: [
                    "Armazenar informações no banco de dados.",
                    "Definir a aparência visual da página.",
                    "Gerenciar servidores.",
                    "Criar tabelas no MySQL."
                ],

                correta: 1,

                explicacao:
                    "Correto! CSS controla cores, tamanhos, posicionamentos e estilos dos elementos."
            }

        ]
    },

    {
        id: 6,
        titulo: "Desenvolvimento Back-End",
        descricao: "Entenda o funcionamento interno das aplicações e seus bancos de dados.",
        emoji: "🗄️",
        imagem: "../img/quiz/backend.jpg",

        explicacao:
            "Você aprenderá a programar a parte interna das aplicações, desenvolvendo regras de negócio, processamento de informações e integração com bancos de dados para aplicações web.",

        aprendizado:
            "O Back-End é responsável pelo processamento dos dados, comunicação com o banco de dados e disponibilização de funcionalidades por meio de serviços e APIs.",

        perguntas: [

            {
                pergunta: "Qual é uma responsabilidade do Back-End?",

                alternativas: [
                    "Escolher exclusivamente as cores da página.",
                    "Criar somente animações visuais.",
                    "Processar informações e executar regras de negócio.",
                    "Desenhar logotipos."
                ],

                correta: 2,

                explicacao:
                    "Correto! O Back-End executa operações internas e processa os dados da aplicação."
            },

            {
                pergunta: "Para que serve um banco de dados?",

                alternativas: [
                    "Armazenar, organizar e consultar informações.",
                    "Editar fotografias.",
                    "Aumentar o brilho do monitor.",
                    "Criar apresentações de slides."
                ],

                correta: 0,

                explicacao:
                    "Correto! Bancos de dados permitem armazenar e consultar informações de maneira organizada."
            }

        ]
    },

    {
        id: 7,
        titulo: "Testes de aplicações",
        descricao: "Aprenda a verificar o funcionamento e a qualidade de um sistema.",
        emoji: "🧪",
        imagem: "../img/quiz/testes.jpg",

        explicacao:
            "Você aprenderá a planejar e executar testes nas aplicações, verificando funcionalidades, identificando falhas e conferindo se o sistema atende aos requisitos definidos.",

        aprendizado:
            "Os testes ajudam a encontrar problemas antes que a aplicação seja disponibilizada aos usuários, contribuindo para a qualidade e confiabilidade do sistema.",

        perguntas: [

            {
                pergunta: "Qual é o objetivo dos testes de software?",

                alternativas: [
                    "Aumentar o tamanho dos arquivos.",
                    "Identificar falhas e verificar o funcionamento do sistema.",
                    "Apagar os dados dos usuários.",
                    "Impedir que o sistema seja atualizado."
                ],

                correta: 1,

                explicacao:
                    "Correto! Os testes ajudam a identificar defeitos e verificar se o sistema funciona conforme esperado."
            },

            {
                pergunta: "O que acontece quando um teste identifica um erro?",

                alternativas: [
                    "O erro deve ser ignorado.",
                    "O sistema deve ser imediatamente apagado.",
                    "O problema deve ser analisado e corrigido.",
                    "O banco de dados deve ser desligado."
                ],

                correta: 2,

                explicacao:
                    "Correto! A equipe deve investigar a causa do erro e realizar as correções necessárias."
            }

        ]
    },

    {
        id: 8,
        titulo: "Manutenção de sistemas",
        descricao: "Descubra como atualizar e melhorar aplicações existentes.",
        emoji: "⚙️",
        imagem: "../img/quiz/manutencao.jpg",

        explicacao:
            "Você aprenderá a realizar atualizações, correções e melhorias em aplicações desenvolvidas, mantendo os sistemas funcionando e adaptados às novas necessidades.",

        aprendizado:
            "A manutenção pode envolver correção de defeitos, melhoria de desempenho, adaptação a novas tecnologias e inclusão de funcionalidades.",

        perguntas: [

            {
                pergunta: "Qual é a finalidade da manutenção de sistemas?",

                alternativas: [
                    "Manter e melhorar o funcionamento das aplicações.",
                    "Impedir que usuários utilizem o sistema.",
                    "Eliminar todas as funcionalidades.",
                    "Substituir o banco de dados por imagens."
                ],

                correta: 0,

                explicacao:
                    "Correto! A manutenção mantém a aplicação funcional e permite sua evolução."
            },

            {
                pergunta: "O que caracteriza uma atualização de software?",

                alternativas: [
                    "Apenas trocar o papel de parede.",
                    "Modificar o monitor do computador.",
                    "Desligar o servidor permanentemente.",
                    "Aplicar correções, melhorias ou novas funcionalidades."
                ],

                correta: 3,

                explicacao:
                    "Correto! Atualizações podem corrigir problemas e adicionar melhorias ao sistema."
            }

        ]
    },

    {
        id: 9,
        titulo: "Suporte ao usuário",
        descricao: "Aprenda a auxiliar pessoas na utilização de aplicações.",
        emoji: "🛠️",
        imagem: "../img/quiz/suporte.jpg",

        explicacao:
            "Você aprenderá a prestar suporte aos usuários, identificando dificuldades, esclarecendo dúvidas, orientando a utilização das aplicações e auxiliando na resolução de problemas.",

        aprendizado:
            "O suporte ao usuário exige comunicação clara, capacidade de identificar problemas e conhecimento sobre o funcionamento dos sistemas.",

        perguntas: [

            {
                pergunta: "Qual é a principal função do suporte ao usuário?",

                alternativas: [
                    "Desenvolver somente jogos.",
                    "Auxiliar os usuários na utilização e resolução de problemas.",
                    "Impedir o acesso às aplicações.",
                    "Criar exclusivamente bancos de dados."
                ],

                correta: 1,

                explicacao:
                    "Correto! O suporte ajuda os usuários a utilizar os sistemas e solucionar dificuldades."
            },

            {
                pergunta: "Ao receber uma reclamação de um usuário, qual deve ser a primeira atitude?",

                alternativas: [
                    "Ignorar a reclamação.",
                    "Apagar os arquivos do computador.",
                    "Ouvir o usuário e identificar o problema.",
                    "Desinstalar imediatamente a aplicação."
                ],

                correta: 2,

                explicacao:
                    "Correto! É importante compreender o problema antes de propor uma solução."
            }

        ]
    }

];


// ======================================
// ELEMENTOS DA PÁGINA
// ======================================

const grade = document.querySelector("#uc-grid");

const modal = document.querySelector("#quiz-modal");

const quizContent = document.querySelector("#quiz-content");
const quizResult = document.querySelector("#quiz-result");

const botaoFechar = document.querySelector("#quiz-close");
const botaoProximo = document.querySelector("#quiz-next");
const botaoResultado = document.querySelector("#result-close");

const alternativas = document.querySelector("#quiz-options");

const feedback = document.querySelector("#quiz-feedback");

let unidadeAtual = null;
let perguntaAtual = 0;
let alternativaSelecionada = null;
let respostaConfirmada = false;

const unidadesConcluidas = new Set();


// ======================================
// CRIAÇÃO DOS CARTÕES
// ======================================

function criarCartoes() {

    grade.innerHTML = "";

    unidades.forEach(unidade => {

        const card = document.createElement("article");

        card.className = "program-item";

        card.dataset.id = unidade.id;

        card.innerHTML = `
            <span>${String(unidade.id).padStart(2, "0")}</span>

            <h3>${unidade.titulo}</h3>

            <p>${unidade.descricao}</p>

            <span class="uc-status"></span>

            <button type="button">
                EXPLORAR UNIDADE →
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            abrirQuiz(unidade.id);
        });

        grade.appendChild(card);

    });

}


// ======================================
// ABRIR QUIZ
// ======================================

function abrirQuiz(id) {

    unidadeAtual = unidades.find(u => u.id === id);

    perguntaAtual = 0;

    quizContent.hidden = false;
    quizResult.hidden = true;

    document.querySelector("#quiz-number").textContent =
        String(unidadeAtual.id).padStart(2, "0");

    document.querySelector("#quiz-title").textContent =
        unidadeAtual.titulo;

    document.querySelector("#quiz-description").textContent =
        unidadeAtual.descricao;

    document.querySelector("#quiz-category").textContent =
        "UNIDADE CURRICULAR " + unidadeAtual.id;

    modal.hidden = false;

    carregarPergunta();

}


// ======================================
// CARREGAR PERGUNTA
// ======================================

function carregarPergunta() {

    const pergunta = unidadeAtual.perguntas[perguntaAtual];

    alternativaSelecionada = null;
    respostaConfirmada = false;

    document.querySelector("#question-counter").textContent =
        `Pergunta ${perguntaAtual + 1} de ${unidadeAtual.perguntas.length}`;

    document.querySelector("#question-progress").style.width =
        `${((perguntaAtual + 1) / unidadeAtual.perguntas.length) * 100}%`;

    document.querySelector("#question-text").textContent =
        pergunta.pergunta;

    feedback.textContent = "";
    feedback.className = "";

    botaoProximo.disabled = true;

    botaoProximo.textContent = "CONFIRMAR RESPOSTA →";

    alternativas.innerHTML = "";

    pergunta.alternativas.forEach((texto, index) => {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.className = "quiz-option";

        botao.textContent =
            `${String.fromCharCode(65 + index)}. ${texto}`;

        botao.addEventListener("click", () => {

            selecionarAlternativa(index, botao);

        });

        alternativas.appendChild(botao);

    });

}


// ======================================
// SELECIONAR ALTERNATIVA
// ======================================

function selecionarAlternativa(index, botao) {

    if (respostaConfirmada) return;

    alternativaSelecionada = index;

    document.querySelectorAll(".quiz-option").forEach(opcao => {

        opcao.classList.remove("selected");

    });

    botao.classList.add("selected");

    botaoProximo.disabled = false;

}


// ======================================
// CONFIRMAR RESPOSTA
// ======================================

function confirmarResposta() {

    if (alternativaSelecionada === null) return;

    const pergunta = unidadeAtual.perguntas[perguntaAtual];

    const opcoes = document.querySelectorAll(".quiz-option");

    const acertou =
        alternativaSelecionada === pergunta.correta;

    if (!acertou) {

        feedback.textContent =
            "Ainda não foi dessa vez. Tente novamente e observe as alternativas!";

        feedback.className = "error";

        return;
    }

    respostaConfirmada = true;

    opcoes.forEach((opcao, index) => {

        opcao.disabled = true;

        if (index === pergunta.correta) {
            opcao.classList.add("correct");
        }

    });

    feedback.textContent = pergunta.explicacao;

    feedback.className = "success";

    if (perguntaAtual < unidadeAtual.perguntas.length - 1) {

        botaoProximo.textContent = "PRÓXIMA PERGUNTA →";

    } else {

        botaoProximo.textContent = "VER O QUE VOCÊ APRENDEU →";

    }

}


// ======================================
// AVANÇAR QUIZ
// ======================================

botaoProximo.addEventListener("click", () => {

    if (!respostaConfirmada) {

        confirmarResposta();

        return;
    }

    if (perguntaAtual < unidadeAtual.perguntas.length - 1) {

        perguntaAtual++;

        carregarPergunta();

        return;
    }

    apresentarResultado();

});


// ======================================
// APRESENTAR RESULTADO E IMAGEM
// ======================================

function apresentarResultado() {

    quizContent.hidden = true;
    quizResult.hidden = false;

    document.querySelector("#result-title").textContent =
        unidadeAtual.titulo;

    document.querySelector("#result-description").textContent =
        unidadeAtual.explicacao;

    document.querySelector("#result-learning").textContent =
        unidadeAtual.aprendizado;

    const imagem = document.querySelector("#result-img");

    const emoji = document.querySelector("#result-emoji");

    emoji.textContent = unidadeAtual.emoji;

    imagem.alt = "Ilustração de " + unidadeAtual.titulo;

    imagem.onerror = () => {

        imagem.hidden = true;

        emoji.hidden = false;

    };

    imagem.onload = () => {

        imagem.hidden = false;

        emoji.hidden = true;

    };

    imagem.hidden = false;

    imagem.src = unidadeAtual.imagem;

    // Registra a unidade como concluída
    unidadesConcluidas.add(unidadeAtual.id);

    atualizarProgresso();

}


// ======================================
// ATUALIZAR PROGRESSO GERAL
// ======================================

function atualizarProgresso() {

    const total = unidades.length;

    const concluidas = unidadesConcluidas.size;

    const porcentagem = (concluidas / total) * 100;

    document.querySelector("#completed-count").textContent =
        `${concluidas} de ${total}`;

    document.querySelector("#overall-progress").style.width =
        `${porcentagem}%`;

    unidades.forEach(unidade => {

        const card = grade.querySelector(
            `[data-id="${unidade.id}"]`
        );

        if (!card) return;

        const status = card.querySelector(".uc-status");

        if (unidadesConcluidas.has(unidade.id)) {

            card.classList.add("completed");

            status.textContent = "✓ UNIDADE EXPLORADA";

            card.querySelector("button").textContent =
                "REVISAR UNIDADE →";

        }

    });

}


// ======================================
// FECHAR JANELA
// ======================================

function fecharQuiz() {

    modal.hidden = true;

}

botaoFechar.addEventListener("click", fecharQuiz);

botaoResultado.addEventListener("click", fecharQuiz);

modal.addEventListener("click", event => {

    if (event.target === modal) {

        fecharQuiz();

    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !modal.hidden) {

        fecharQuiz();

    }

});


// ======================================
// FINALIZAR EXPERIÊNCIA
// ======================================

document.querySelector("#finish-button").addEventListener("click", () => {

    const progresso = {
        unidadesConcluidas: [...unidadesConcluidas],
        totalConcluidas: unidadesConcluidas.size,
        totalUnidades: unidades.length
    };

    window.dispatchEvent(
        new CustomEvent("senac:finalizar-experiencia", {
            detail: progresso
        })
    );

    window.location.href = "index.html";

});


// ======================================
// INICIALIZAÇÃO
// ======================================

criarCartoes();

atualizarProgresso();

console.log("SENAC Experience VR - Quizzes iniciados!");
console.log("Unidades disponíveis:", unidades.length);