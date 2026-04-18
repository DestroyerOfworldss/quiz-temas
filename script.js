// Função para trocar entre as telas de Login e Cadastro
function toggleAuth() {
    document.getElementById("login-screen").classList.toggle("hidden");
    document.getElementById("register-screen").classList.toggle("hidden");
    document.getElementById("auth-error").classList.add("hidden");
}

// Função para Salvar um novo usuário no Navegador
function cadastrar() {
    const user = document.getElementById("reg-user").value.trim();
    const pass = document.getElementById("reg-pass").value;
    const erroMsg = document.getElementById("auth-error");

    if (user === "" || pass === "") {
        erroMsg.innerText = "Preencha todos os campos!";
        erroMsg.classList.remove("hidden");
        return;
    }

    // Verifica se o usuário já existe
    if (localStorage.getItem(user)) {
        erroMsg.innerText = "Nome de Agente já ocupado!";
        erroMsg.classList.remove("hidden");
    } else {
        // Salva no LocalStorage: Chave é o usuário, Valor é a senha
        localStorage.setItem(user, pass);
        alert("Agente Registrado com Sucesso!");
        toggleAuth(); // Volta para o login
    }
}

// Função para Validar o Login
function login() {
    const user = document.getElementById("login-user").value.trim();
    const pass = document.getElementById("login-pass").value;
    const erroMsg = document.getElementById("auth-error");

    const senhaSalva = localStorage.getItem(user);

    if (senhaSalva && senhaSalva === pass) {
        // Sucesso!
        document.getElementById("auth-container").classList.add("hidden");
        document.getElementById("main-content").classList.remove("hidden");
        document.getElementById("agent-name").innerText = user.toUpperCase();
    } else {
        erroMsg.innerText = "Acesso Negado: Credenciais Inválidas.";
        erroMsg.classList.remove("hidden");
    }
}

const temas = {
    jujutsu: [
        {
            pergunta: "Quem é conhecido como o 'Feiticeiro Mais Forte'?",
            opcoes: ["Suguru Geto", "Satoru Gojo", "Yuta Okkotsu"],
            correta: 1,
            wiki: "Satoru Gojo é o herdeiro do Ilimitado e dos Seis Olhos..."
        },
        {
        pergunta: "Quem é conhecido como o 'Feiticeiro Mais Forte da Era Atual'?",
        opcoes: ["Suguru Geto", "Satoru Gojo", "Yuta Okkotsu"],
        correta: 1,
        wiki: "Satoru Gojo é o herdeiro do Ilimitado e dos Seis Olhos. Sua mera existência alterou o equilíbrio do mundo das maldições."
    },
    {
        pergunta: "Qual é o nome da técnica inata de Megumi Fushiguro?",
        opcoes: ["Técnica das Dez Sombras", "Manipulação de Sangue", "Fala Amaldiçoada"],
        correta: 0,
        wiki: "A Técnica das Dez Sombras permite ao usuário invocar dez shikigamis diferentes usando sombras como intermediário, incluindo o poderoso Mahoraga."
    },
    {
        pergunta: "Quantos dedos de Sukuna existem no total?",
        opcoes: ["10 dedos", "15 dedos", "20 dedos"],
        correta: 2,
        wiki: "Ryomen Sukuna era um feiticeiro humano que se transformou em maldição. Seus 20 dedos foram selados como objetos amaldiçoados de nível especial."
    },
    {
        pergunta: "Qual é a condição para ativar a técnica 'Ratio' de Nanami?",
        opcoes: ["Acertar o ponto 7:3", "Gritar o nome da técnica", "Estar em horas extras"],
        correta: 0,
        wiki: "A técnica Ratio divide o alvo em dez partes e cria um ponto fraco na proporção 7:3, permitindo danos críticos mesmo contra oponentes mais fortes."
    },
    {
        pergunta: "Qual o nome da Expansão de Domínio de Mahito?",
        opcoes: ["Vazio Infinito", "Auto-Encarnação da Perfeição", "Jardim das Sombras Quiméricas"],
        correta: 1,
        wiki: "Neste domínio, Mahito está literalmente na palma das mãos do oponente, permitindo que ele transfigure a alma de qualquer um sem precisar de contato físico."
    },
    {
        pergunta: "Quem foi o responsável por selar Satoru Gojo no Reino de Prisão?",
        opcoes: ["Kenjaku (no corpo de Geto)", "Sukuna", "Toji Fushiguro"],
        correta: 0,
        wiki: "Kenjaku utilizou o corpo de Suguru Geto para confundir as emoções de Gojo por um instante, tempo suficiente para o selamento ocorrer em Shibuya."
    },
    {
        pergunta: "Qual é a técnica de cura usada por feiticeiros?",
        opcoes: ["Energia Reversa", "Cura Amaldiçoada", "Flash Negro"],
        correta: 0,
        wiki: "A Técnica Amaldiçoada Reversa envolve multiplicar energia negativa com negativa para criar energia positiva, capaz de regenerar corpos humanos."
    },
    {
        pergunta: "Toji Fushiguro não possui energia amaldiçoada devido a qual condição?",
        opcoes: ["Um acidente", "Restrição Celestial", "Voto de Vinculação"],
        correta: 1,
        wiki: "A Restrição Celestial de Toji eliminou toda a sua energia amaldiçoada em troca de habilidades físicas sobre-humanas e sentidos aguçados."
    },
    {
        pergunta: "Qual é o nome da escola de Jujutsu em Tóquio?",
        opcoes: ["Kyoto Jujutsu High", "Tokyo Jujutsu High", "Sendai Academy"],
        correta: 1,
        wiki: "A Escola Técnica de Magia Metropolitana de Tóquio é uma das duas únicas instituições no Japão dedicadas ao treinamento de feiticeiros."
    },
    {
        pergunta: "O que acontece quando um feiticeiro atinge o 'Flash Negro' (Kokuhen)?",
        opcoes: ["Ele dorme", "A energia amaldiçoada brilha em preto", "Ele perde o braço"],
        correta: 1,
        wiki: "O Flash Negro ocorre quando a energia amaldiçoada é aplicada em 0,000001 segundos após o impacto físico, aumentando o poder do golpe em 2.5 vezes."
    },
    {
        pergunta: "Quem é o receptáculo atual de Sukuna no início da história?",
        opcoes: ["Yuji Itadori", "Yuta Okkotsu", "Junpei"],
        correta: 0,
        wiki: "Yuji Itadori possui uma resistência rara que o permite conter a alma de Sukuna sem perder o controle de seu corpo permanentemente."
    },
    {
        pergunta: "Qual é o grau de classificação de Maki Zenin no início do anime?",
        opcoes: ["Grau 1", "Grau 2", "Grau 4"],
        correta: 2,
        wiki: "Apesar de suas habilidades de combate, o Clã Zenin propositalmente boicotou Maki, mantendo-a no Grau 4 por ela não possuir energia amaldiçoada."
    },
    {
        pergunta: "Qual é o nome do Shikigami mais forte da Técnica das Dez Sombras?",
        opcoes: ["Nue", "General Divino Mahoraga", "Cães Divinos"],
        correta: 1,
        wiki: "Mahoraga tem a habilidade de se adaptar a qualquer fenômeno. Uma vez que ele sobrevive a um ataque, ele se torna imune ou cria um contra-ataque perfeito."
    },
    {
        pergunta: "Qual é o passatempo favorito de Aoi Todo?",
        opcoes: ["Ler mangá", "Ir a shows da Takada-chan", "Cozinhar"],
        correta: 1,
        wiki: "Todo é um fã obsessivo da idol Nobuko Takada. Ele usa sua imaginação fértil para criar cenários onde ela o aconselha durante as lutas."
    },
    {
        pergunta: "Qual ferramenta amaldiçoada Maki usa para enfrentar maldições?",
        opcoes: ["Playful Cloud (Nuvem Brincalhona)", "Dragon Bone", "Lança Invertida do Céu"],
        correta: 0,
        wiki: "A Nuvem Brincalhona é a única ferramenta de nível especial que não possui uma técnica imbuída; seu poder depende puramente da força física do usuário."
    },
    {
        pergunta: "Como se chama a técnica de Nobara Kugisaki?",
        opcoes: ["Ressonância", "Manipulação de Bonecos", "Vodu Sombrio"],
        correta: 0,
        wiki: "Através da Ressonância, Nobara usa seu martelo, pregos e bonecos de palha para atacar a alma do oponente usando partes do corpo dele."
    },
    {
        pergunta: "Quem é o diretor da escola de Jujutsu de Tóquio?",
        opcoes: ["Yoshinobu Gakuganji", "Masamichi Yaga", "Kento Nanami"],
        correta: 1,
        wiki: "Yaga é um mestre em Bonecos Amaldiçoados e o criador de Panda, um 'Cadáver Amaldiçoado Mutante Abrupto'."
    },
    {
        pergunta: "Qual é o nome da técnica de transplante de corpos de Kenjaku?",
        opcoes: ["Troca de Almas", "Possessão Cerebral", "Mudar de Face"],
        correta: 1,
        wiki: "Kenjaku pode trocar de corpo ao transplantar seu próprio cérebro para um cadáver, ganhando acesso às memórias e técnicas inatas do hospedeiro."
    },
    {
        pergunta: "O 'Vazio Infinito' é a Expansão de Domínio de quem?",
        opcoes: ["Jogo", "Satoru Gojo", "Dagon"],
        correta: 1,
        wiki: "O Vazio Infinito força o alvo a receber informações infinitas, paralisando seu cérebro e corpo em um estado de percepção eterna."
    },
    {
        pergunta: "Qual é o objetivo principal de Geto/Kenjaku em Shibuya?",
        opcoes: ["Matar Itadori", "Selar Gojo", "Destruir a escola"],
        correta: 1,
        wiki: "O plano central do Incidente de Shibuya era remover Satoru Gojo do tabuleiro, pois ele era o único obstáculo para a evolução da humanidade via energia amaldiçoada."
    }

    ],
    webdev: [
        {
            pergunta: "O que significa HTML?",
            opcoes: ["Hyperlinks Text Mark", "HyperText Markup Language", "Home Tool Markup"],
            correta: 1,
            wiki: "O HTML é a base da web, responsável pela estrutura dos sites."
        },
        { pergunta: "Qual tag é usada para criar um link?", opcoes: ["<link>", "<a>", "<href>"], correta: 1, wiki: "A tag <a> (anchor) define um hiperlink, que liga uma página a outra." },
        { pergunta: "No CSS, como selecionamos um ID?", opcoes: [".nome", "#nome", "@nome"], correta: 1, wiki: "O símbolo '#' é usado para selecionar elementos únicos via ID." },
        { pergunta: "Qual propriedade CSS muda a cor do texto?", opcoes: ["text-style", "font-color", "color"], correta: 2, wiki: "A propriedade 'color' define a cor da fonte do elemento." },
        { pergunta: "Como declarar uma variável no JS moderno?", opcoes: ["var", "let/const", "int"], correta: 1, wiki: "'let' permite reatribuir valores, enquanto 'const' cria uma variável constante." },
        { pergunta: "Para que serve o comando 'console.log()'?", opcoes: ["Criar um alerta", "Exibir dados no terminal do navegador", "Mudar o CSS"], correta: 1, wiki: "É a ferramenta principal de depuração para ver o que está acontecendo no código." },
        { pergunta: "O que é o DOM?", opcoes: ["Um jogo de PC", "Document Object Model", "Uma marca de processador"], correta: 1, wiki: "O DOM é a interface que permite que o JS altere o HTML e CSS dinamicamente." },
        { pergunta: "Qual tag HTML é usada para incluir JavaScript?", opcoes: ["<js>", "<script>", "<javascript>"], correta: 1, wiki: "A tag <script> pode conter código JS ou apontar para um arquivo externo." },
        { pergunta: "Como centralizar uma div com Flexbox?", opcoes: ["align: center", "display: flex; justify-content: center;", "margin: 0;"], correta: 1, wiki: "Flexbox é o método mais moderno e fácil de alinhar elementos em containers." },
        { pergunta: "O que o comando 'git push' faz?", opcoes: ["Baixa o código", "Envia o código para o servidor", "Apaga o projeto"], correta: 1, wiki: "O push 'empurra' suas alterações locais para um repositório remoto como o GitHub." },
        { pergunta: "Qual é a função do CSS?", opcoes: ["Dar lógica", "Estruturar o texto", "Estilizar a página"], correta: 2, wiki: "O CSS controla cores, fontes, espaçamentos e todo o visual do site." },
        { pergunta: "O que significa 'Responsive Design'?", opcoes: ["Site que carrega rápido", "Site que se adapta ao celular e PC", "Site com chat"], correta: 1, wiki: "Design responsivo usa media queries para ajustar o layout conforme o tamanho da tela." },
        { pergunta: "Como comentamos uma linha no JavaScript?", opcoes: ["", "//", "/*"], correta: 1, wiki: "Duas barras '//' indicam que o restante daquela linha é um comentário." },
        { pergunta: "Qual é o evento de clique no JavaScript?", opcoes: ["onclick", "onhover", "onpress"], correta: 0, wiki: "O evento 'click' dispara uma função quando o usuário clica no elemento." },
        { pergunta: "O que é um 'Array'?", opcoes: ["Uma função", "Uma lista de dados", "Um tipo de erro"], correta: 1, wiki: "Arrays permitem armazenar múltiplos valores em uma única variável indexada." },
        { pergunta: "O que é o 'Body' no HTML?", opcoes: ["Onde fica o título do site", "O conteúdo visível da página", "Onde ficam os scripts"], correta: 1, wiki: "Tudo o que o usuário vê na tela (textos, imagens) fica dentro da tag <body>." },
        { pergunta: "Qual tag é usada para títulos principais?", opcoes: ["<p>", "<h6>", "<h1>"], correta: 2, wiki: "<h1> representa o título de maior importância na hierarquia da página." },
        { pergunta: "O que faz o seletor CSS ':hover'?", opcoes: ["Muda ao clicar", "Muda ao passar o mouse por cima", "Muda ao rolar a página"], correta: 1, wiki: "É uma pseudo-classe que aplica estilos quando o ponteiro do mouse está sobre o elemento." },
        { pergunta: "Para que serve o Framework Bootstrap?", opcoes: ["Criar bancos de dados", "Acelerar o desenvolvimento do layout", "Lógica de servidor"], correta: 1, wiki: "Bootstrap oferece componentes prontos de CSS para criar sites bonitos rapidamente." },
        { pergunta: "O que é o GitHub?", opcoes: ["Um navegador", "Um servidor de hospedagem de código", "Uma linguagem"], correta: 1, wiki: "GitHub é a maior plataforma do mundo para hospedar e colaborar em projetos de software." }
    ],
    geral: [
        { pergunta: "Qual o maior planeta do sistema solar?", opcoes: ["Terra", "Marte", "Júpiter"], correta: 2, wiki: "Júpiter é um gigante gasoso com massa 318 vezes maior que a da Terra." },
        { pergunta: "Qual país inventou o chuveiro elétrico?", opcoes: ["Brasil", "EUA", "Alemanha"], correta: 0, wiki: "O chuveiro elétrico foi desenvolvido no Brasil em 1927 por Francisco Canhos." },
        { pergunta: "Quantos continentes existem no mundo?", opcoes: ["5", "6", "7"], correta: 1, wiki: "Geograficamente, são considerados 6: América, Europa, Ásia, África, Oceania e Antártida." },
        { pergunta: "Quem pintou a Mona Lisa?", opcoes: ["Van Gogh", "Picasso", "Da Vinci"], correta: 2, wiki: "Leonardo da Vinci foi um polímata do Renascimento que criou esta obra icônica." },
        { pergunta: "Qual a capital da França?", opcoes: ["Londres", "Paris", "Roma"], correta: 1, wiki: "Paris é conhecida como a 'Cidade Luz' e é um centro global de arte e cultura." },
        { pergunta: "Qual o metal cujo símbolo químico é Au?", opcoes: ["Prata", "Cobre", "Ouro"], correta: 2, wiki: "Au vem do latim 'Aurum', que significa 'brilhante'." },
        { pergunta: "Qual animal é conhecido como o Rei da Selva?", opcoes: ["Tigre", "Leão", "Elefante"], correta: 1, wiki: "Embora morem na savana, os leões levam o título por sua força e posição no topo da cadeia." },
        { pergunta: "Quantos segundos tem um minuto?", opcoes: ["60", "100", "120"], correta: 0, wiki: "O sistema de tempo sexagesimal (base 60) foi herdado dos antigos babilônios." },
        { pergunta: "Quem foi o primeiro homem a pisar na Lua?", opcoes: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin"], correta: 1, wiki: "Em 1969, Neil Armstrong proferiu a frase: 'Um pequeno passo para o homem, um salto gigante para a humanidade'." },
        { pergunta: "Qual é o maior oceano do mundo?", opcoes: ["Atlântico", "Índico", "Pacífico"], correta: 2, wiki: "O Pacífico cobre cerca de um terço da superfície da Terra." },
        { pergunta: "Qual o idioma mais falado no mundo?", opcoes: ["Espanhol", "Inglês", "Mandarim"], correta: 1, wiki: "O Inglês lidera como língua global, considerando nativos e pessoas que aprenderam depois." },
        { pergunta: "Em que ano começou a Segunda Guerra Mundial?", opcoes: ["1914", "1939", "1945"], correta: 1, wiki: "O conflito começou em 1º de setembro de 1939 com a invasão da Polônia." },
        { pergunta: "Qual a montanha mais alta do mundo?", opcoes: ["K2", "Monte Everest", "Aconcágua"], correta: 1, wiki: "O Everest tem 8.848 metros de altitude acima do nível do mar." },
        { pergunta: "Qual órgão do corpo humano bombeia o sangue?", opcoes: ["Pulmão", "Fígado", "Coração"], correta: 2, wiki: "O coração funciona como uma bomba muscular que circula o sangue por todo o corpo." },
        { pergunta: "Qual a maior floresta tropical do mundo?", opcoes: ["Savana", "Amazônia", "Pantanal"], correta: 1, wiki: "A Amazônia é vital para a regulação do clima global e abriga biodiversidade imensa." },
        { pergunta: "O que o termômetro mede?", opcoes: ["Pressão", "Temperatura", "Umidade"], correta: 1, wiki: "O termômetro indica a energia térmica de um corpo ou ambiente." },
        { pergunta: "Qual a cor resultante da mistura de azul e amarelo?", opcoes: ["Verde", "Roxo", "Laranja"], correta: 0, wiki: "Verde é uma cor secundária obtida através da mistura dessas duas cores primárias." },
        { pergunta: "Quem escreveu 'Dom Casmurro'?", opcoes: ["Monteiro Lobato", "Machado de Assis", "Clarice Lispector"], correta: 1, wiki: "Machado de Assis é um dos maiores nomes da literatura brasileira e mundial." },
        { pergunta: "Qual o nome do satélite natural da Terra?", opcoes: ["Marte", "Sol", "Lua"], correta: 2, wiki: "A Lua influencia as marés da Terra e é o quinto maior satélite do sistema solar." },
        { pergunta: "Quantos lados tem um hexágono?", opcoes: ["5", "6", "8"], correta: 1, wiki: "Um hexágono é um polígono de seis lados e seis ângulos internos." }
    ]
};

let perguntasAtuais = [];
let indiceAtual = 0;
let acertos = 0;

function iniciarJogo(temaEscolhido) {
    // 1. Configura as perguntas baseadas no tema
    perguntasAtuais = temas[temaEscolhido];
    indiceAtual = 0;
    acertos = 0;

    // 2. Ajusta a interface
    document.getElementById("menu-temas").classList.add("hidden");
    document.getElementById("game-container").classList.remove("hidden");
    document.getElementById("score").classList.remove("hidden");
    document.getElementById("score").innerText = `ACERTOS: 0`;

    carregarPergunta();
}

function carregarPergunta() {
    const p = perguntasAtuais[indiceAtual];
    document.getElementById("pergunta").innerText = p.pergunta;
    const divOpcoes = document.getElementById("opcoes");
    divOpcoes.innerHTML = "";
    document.getElementById("wiki-card").classList.add("hidden");

    p.opcoes.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => verificarResposta(index);
        divOpcoes.appendChild(btn);
    });
}

function verificarResposta(escolha) {
    const p = perguntasAtuais[indiceAtual];
    if (escolha === p.correta) {
        acertos++;
        document.getElementById("score").innerText = `ACERTOS: ${acertos}`;
        mostrarWiki(p);
    } else {
        alert("ACESSO NEGADO: Resposta incorreta.");
    }
}

function mostrarWiki(dados) {
    document.getElementById("opcoes").innerHTML = ""; 
    document.getElementById("wiki-card").classList.remove("hidden");
    document.getElementById("wiki-texto").innerText = dados.wiki;
}

function proximaPergunta() {
    indiceAtual++;
    if (indiceAtual < perguntasAtuais.length) {
        carregarPergunta();
    } else {
        document.getElementById("game-container").innerHTML = `
            <h2>SISTEMA CONCLUÍDO</h2>
            <p>Você desbloqueou todos os arquivos deste tema!</p>
            <button onclick="location.reload()">VOLTAR AO MENU</button>
        `;
    }
}
let vidas = 3; // O jogador começa com 3 chances

function carregarPergunta() {
    const p = perguntasAtuais[indiceAtual];
    const terminal = document.querySelector(".terminal");
    
    // Remove a classe de erro caso ela esteja lá de uma rodada anterior
    terminal.classList.remove("shake");
    
    document.getElementById("pergunta").innerText = p.pergunta;
    const divOpcoes = document.getElementById("opcoes");
    divOpcoes.innerHTML = "";
    document.getElementById("wiki-card").classList.add("hidden");

    // Adiciona o contador de vidas no placar se ainda não existir
    document.getElementById("score").innerHTML = `ACERTOS: ${acertos} | VIDAS: ${"❤️".repeat(vidas)}`;

    p.opcoes.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => verificarResposta(index);
        divOpcoes.appendChild(btn);
    });
}

function verificarResposta(escolha) {
    const p = perguntasAtuais[indiceAtual];
    const terminal = document.querySelector(".terminal");

    if (escolha === p.correta) {
        acertos++;
        terminal.classList.remove("shake");
        mostrarWiki(p);
    } else {
        // LÓGICA DE ERRO
        vidas--;
        terminal.classList.add("shake"); // Faz a tela tremer
        
        // Remove a animação após ela terminar para poder repetir depois
        setTimeout(() => terminal.classList.remove("shake"), 400);

        if (vidas <= 0) {
            finalizarJogo("SISTEMA BLOQUEADO: Muitas tentativas incorretas.");
        } else {
            document.getElementById("score").innerHTML = `ACERTOS: ${acertos} | VIDAS: ${"❤️".repeat(vidas)}`;
            alert("ACESSO NEGADO! Tente novamente.");
        }
    }
}

function finalizarJogo(mensagem) {
    const container = document.getElementById("game-container");
    container.innerHTML = `
        <h2 style="color: #ff4b4b;">${mensagem}</h2>
        <button onclick="location.reload()">REINICIAR TERMINAL</button>
    `;
    document.getElementById("score").classList.add("hidden");
    document.getElementById("wiki-card").classList.add("hidden");
}
function mostrarWikiComEfeito(texto) {
    const elemento = document.getElementById("wiki-texto");
    elemento.innerText = "";
    let i = 0;
    const interval = setInterval(() => {
        elemento.innerText += texto.charAt(i);
        i++;
        if (i >= texto.length) clearInterval(interval);
    }, 20); // Velocidade da digitação
}
// 1. Função para carregar o Ranking no Menu
function carregarRanking() {
    const lista = document.getElementById("ranking-lista");
    lista.innerHTML = "";

    // Pegamos todos os usuários do localStorage
    let jogadores = [];
    for (let i = 0; i < localStorage.length; i++) {
        let nome = localStorage.key(i);
        // Filtramos para não pegar dados que não sejam scores (como senhas)
        // Uma dica: salve o score com um prefixo, ex: "score_Niko"
        if (nome.startsWith("score_")) {
            jogadores.push({
                nome: nome.replace("score_", ""),
                pontos: parseInt(localStorage.getItem(nome))
            });
        }
    }

    // Ordena do maior para o menor
    jogadores.sort((a, b) => b.pontos - a.pontos);

    // Pega apenas os 3 primeiros
    jogadores.slice(0, 3).forEach((j, index) => {
        const item = document.createElement("li");
        item.innerText = `${index + 1}º ${j.nome.toUpperCase()} - ${j.pontos} ACERTOS`;
        lista.appendChild(item);
    });
}

// 2. Atualizar a função de finalizar jogo para salvar o recorde
function finalizarJogo(mensagem) {
    const usuarioAtual = document.getElementById("agent-name").innerText.toLowerCase();
    const recordeAtual = localStorage.getItem(`score_${usuarioAtual}`) || 0;

    // Se a pontuação atual for maior que o recorde, salva
    if (acertos > recordeAtual) {
        localStorage.setItem(`score_${usuarioAtual}`, acertos);
    }

    const container = document.getElementById("game-container");
    container.innerHTML = `
        <h2 style="color: ${vidas <= 0 ? '#ff4b4b' : 'var(--primary)'};">${mensagem}</h2>
        <p>Pontuação final: ${acertos}</p>
        <button onclick="voltarAoMenu()">VOLTAR AO MENU</button>
    `;
    document.getElementById("score").classList.add("hidden");
    document.getElementById("wiki-card").classList.add("hidden");
}

function voltarAoMenu() {
    document.getElementById("game-container").classList.add("hidden");
    document.getElementById("menu-temas").classList.remove("hidden");
    carregarRanking(); // Atualiza a lista ao voltar
}

// Chame carregarRanking() dentro da sua função de login() 
// para que ele apareça assim que o usuário entrar.