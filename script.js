// Variáveis Globais
let alunos = []; 
let perfilAtual = "";
let pontos = 0;

// Variáveis dos Jogos
let meu21 = 0;
let sistema21 = 0;
let erroForca = 0;
let letrasForca = ["_", "_", "_", "_"];

// 1. MUDAR DE TELA
function irParaLogin(perfil) {
    perfilAtual = perfil;
    document.getElementById("tela-inicial").style.display = "none";
    document.getElementById("tela-login").style.display = "block";
    document.getElementById("titulo-login").innerText = "Login de " + perfil;
}

function irParaGamificacao() {
    document.getElementById("tela-inicial").style.display = "none";
    document.getElementById("perfil-gamificacao").style.display = "block";
    // Reseta os jogos ao entrar na tela
    meu21 = 0; sistema21 = 0; erroForca = 0;
    letrasForca = ["_", "_", "_", "_"];
    document.getElementById("forca-letras-ocultas").innerText = "_ _ _ _";
    document.getElementById("pontos-player").innerText = "0";
    document.getElementById("pontos-sistema").innerText = "0";
    document.getElementById("resultado-21").innerText = "";
    document.getElementById("forca-erros").innerText = "0";
    document.getElementById("resultado-forca").innerText = "";
}

function voltarInicio() {
    // Esconde todas as telas possíveis e mostra a inicial
    document.getElementById("tela-login").style.display = "none";
    document.getElementById("perfil-professor").style.display = "none";
    document.getElementById("perfil-estudante").style.display = "none";
    document.getElementById("perfil-gamificacao").style.display = "none";
    document.getElementById("tela-inicial").style.display = "block";
}

// 2. LOGIN BÁSICO
function autenticar() {
    let u = document.getElementById("usuario").value;
    let s = document.getElementById("senha").value;

    if (u == "" || s == "") {
        alert("Preencha os campos!");
        return;
    }
    if (s.length < 6) {
        alert("Senha curta demais! Precisa ter 6 caracteres.");
        return;
    }

    document.getElementById("tela-login").style.display = "none";
    if (perfilAtual == "professor") {
        document.getElementById("perfil-professor").style.display = "block";
    } else {
        document.getElementById("perfil-estudante").style.display = "block";
        mostrarPainelEstudante(u);
    }
}

// 3. PAINEL DO PROFESSOR
function salvarAluno() {
    let nome = document.getElementById("nome-aluno").value;
    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);
    let dias = Number(document.getElementById("dias-letivos").value);
    let faltas = Number(document.getElementById("faltas").value);
    let resp = document.getElementById("nome-resp").value;
    let tel = document.getElementById("tel-resp").value;

    // Validação com IF para evitar campos vazios
    if (nome == "" || dias <= 0 || resp == "" || tel == "") {
        document.getElementById("erro-msg").innerText = "Faltam dados obrigatórios!";
        return;
    }

    let media = (n1 + n2 + n3) / 3;
    let situacao = "Aprovado";
    let motivo = "Nenhum";

    // Regras básicas de aprovação
    if (media < 7) {
        situacao = "Reprovado";
        motivo = "Nota baixa";
    }
    if (faltas > (dias * 0.25)) {
        situacao = "Reprovado";
        motivo = "Muitas faltas";
    }

    // Guarda os dados no dicionário/objeto do aluno
    let aluno = {
        nome: nome, media: media, faltas: faltas, dias: dias,
        situacao: situacao, motivo: motivo, responsavel: resp, telefone: tel
    };

    alunos.push(aluno);
    document.getElementById("erro-msg").innerText = ""; // Limpa mensagem de erro

    // Atualiza a lista usando um laço FOR
    let ul = document.getElementById("lista-alunos-ui");
    ul.innerHTML = "";
    for (let i = 0; i < alunos.length; i++) {
        ul.innerHTML += "<li>" + alunos[i].nome + " (" + alunos[i].situacao + ") - Média: " + alunos[i].media.toFixed(1) + " " +
            "<button onclick='verCompleto(" + i + ")'>Ver</button> " +
            "<button onclick='excluirAluno(" + i + ")'>X</button></li>";
    }

    // Limpa os campos do formulário
    document.getElementById("nome-aluno").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("dias-letivos").value = "";
    document.getElementById("faltas").value = "";
    document.getElementById("nome-resp").value = "";
    document.getElementById("tel-resp").value = "";
}

function verCompleto(i) {
    let aluno = alunos[i];
    document.getElementById("detalhes-aluno").innerHTML = 
        "<h4>" + aluno.nome + "</h4>" +
        "<p>Média Final: " + aluno.media.toFixed(1) + " | Status: " + aluno.situacao + "</p>" +
        "<p>Motivo: " + aluno.motivo + " | Faltas: " + aluno.faltas + " de " + aluno.dias + " dias</p>" +
        "<p>Responsável: " + aluno.responsavel + " | Tel: " + aluno.telefone + "</p>";
    document.getElementById("detalhes-aluno").style.display = "block";
}

function excluirAluno(i) {
    alunos.splice(i, 1);
    alert("Aluno removido.");
    document.getElementById("detalhes-aluno").style.display = "none";
    
    // Atualiza a lista novamente
    let ul = document.getElementById("lista-alunos-ui");
    ul.innerHTML = "";
    for (let j = 0; j < alunos.length; j++) {
        ul.innerHTML += "<li>" + alunos[j].nome + " (" + alunos[j].situacao + ") - Média: " + alunos[j].media.toFixed(1) + " " +
            "<button onclick='verCompleto(" + j + ")'>Ver</button> " +
            "<button onclick='excluirAluno(" + j + ")'>X</button></li>";
    }
}

// 4. PORTAL DO ESTUDANTE
function mostrarPainelEstudante(nomeProcurado) {
    let div = document.getElementById("dados-estudante-tela");
    div.innerHTML = "<p>Nenhum histórico encontrado para este nome de aluno.</p>";

    for (let i = 0; i < alunos.length; i++) {
        if (alunos[i].nome == nomeProcurado) {
            let cor = "cor-aprovado"; // Classe do CSS para azul
            if (alunos[i].situacao == "Reprovado") {
                cor = "cor-reprovado"; // Classe do CSS para vermelho
            }
            
            div.innerHTML = "<div class='" + cor + "'>" +
                "<h3>Histórico de " + alunos[i].nome + "</h3>" +
                "<p>Média Final: " + alunos[i].media.toFixed(1) + " | Status: " + alunos[i].situacao + "</p>" +
                "<p>Motivo do Status: " + alunos[i].motivo + "</p>" +
                "<p>Faltas Registradas: " + alunos[i].faltas + " (Total de dias letivos: " + alunos[i].dias + ")</p>" +
                "<hr style='border: 0.5px solid #323238; margin: 15px 0;'>" +
                "<p><strong>Responsável:</strong> " + alunos[i].responsavel + " | <strong>Contato:</strong> " + alunos[i].telefone + "</p>" +
                "</div>";
            break;
        }
    }
}

// 5. JOGO DO 21
function pedirDado() {
    let dado = Math.floor(Math.random() * 6) + 1;
    meu21 += dado;
    document.getElementById("pontos-player").innerText = meu21;

    if (meu21 > 21) {
        document.getElementById("resultado-21").innerText = "Você estourou! Perdeu.";
        pontos -= 5;
    }
}

function passarVez() {
    if (meu21 == 0 || meu21 > 21) return;

    sistema21 = Math.floor(Math.random() * 10) + 13; // Sorteia um número amador pro sistema entre 13 e 22
    document.getElementById("pontos-sistema").innerText = sistema21;

    if (sistema21 > 21 || meu21 > sistema21) {
        document.getElementById("resultado-21").innerText = "Você ganhou!";
        pontos += 10;
    } else if (meu21 == sistema21) {
        document.getElementById("resultado-21").innerText = "Empate!";
    } else {
        document.getElementById("resultado-21").innerText = "O sistema ganhou!";
        pontos -= 5;
    }
    atualizarMedalha();
}

// 6. JOGO DA FORCA
function jogarLetraForca() {
    let letra = document.getElementById("chute-letra").value.toUpperCase();
    document.getElementById("chute-letra").value = "";

    if (letra == "" || erroForca >= 5) return;

    let palavra = "HTML";
    let acertou = false;

    for (let i = 0; i < palavra.length; i++) {
        if (palavra[i] == letra) {
            letrasForca[i] = letra;
            acertou = true;
        }
    }

    if (acertou == false) {
        erroForca++;
        pontos -= 2; // Desconta pontos por erro
        document.getElementById("forca-erros").innerText = erroForca;
    }

    document.getElementById("forca-letras-ocultas").innerText = letrasForca.join(" ");

    if (letrasForca.join("") == palavra) {
        document.getElementById("resultado-forca").innerText = "Ganhou!";
        pontos += 15;
    } else if (erroForca >= 5) {
        document.getElementById("resultado-forca").innerText = "Fim de jogo! A palavra era HTML";
    }
    atualizarMedalha();
}

// Atualiza a medalha do jogador com base nos pontos acumulados
function atualizarMedalha() {
    let rank = document.getElementById("rank-jogador");
    if (pontos >= 20) {
        rank.innerText = "Ouro 🥇";
    } else if (pontos >= 10) {
        rank.innerText = "Prata 🥈";
    } else {
        rank.innerText = "Bronze 🥉";
    }
}