
const STORAGE_KEY = "dadosEscola";


let dados = JSON.parse(localStorage.getItem(STORAGE_KEY));

if (!dados) {
    dados = {
        admin: {
            username: "Vasco",
            password: "1234"
        },
        turmas: [
            
            {
                id: 1,
                nomeTurma: "Turma 12º Ano - Informática",
                curso: "Técnico de Informática",
                alunos: [
                    {
                        id: 1,
                        nome: "Maria Josefa Chongo",
                        nuit: "12345678901234",
                        email: "maria@example.com",
                        senha: "123456"
                    }
                ]
            }
        ],
        proximoIdTurma: 2,
        proximoIdAluno: 2
    };
    salvar();
}

// 2. Função para salvar automaticamente no localStorage
function salvar() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
}

// 3. Funções de autenticação do Admin
function loginAdmin(username, password) {
    if (dados.admin.username === username && dados.admin.password === password) {
        sessionStorage.setItem("adminLogado", "true");
        mostrarPainelAdmin();
        return true;
    } else {
        alert("Usuário ou senha incorretos!");
        return false;
    }
}

function logoutAdmin() {
    sessionStorage.removeItem("adminLogado");
    document.getElementById("login-section").style.display = "block";
    document.getElementById("admin-panel").style.display = "none";
}

function estaLogado() {
    return sessionStorage.getItem("adminLogado") === "true";
}

// 4. Mostrar/esconder seções
function mostrarPainelAdmin() {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("admin-panel").style.display = "block";
    listarTurmas();
}

// 5. Listar todas as turmas e alunos no painel admin
function listarTurmas() {
    const container = document.getElementById("lista-turmas");
    container.innerHTML = "";

    if (dados.turmas.length === 0) {
        container.innerHTML = "<p>Nenhuma turma cadastrada ainda.</p>";
        return;
    }

    dados.turmas.forEach(turma => {
        const divTurma = document.createElement("div");
        divTurma.className = "turma-card";
        divTurma.innerHTML = `
            <h3>${turma.nomeTurma} - ${turma.curso}</h3>
            <button onclick="abrirEditarTurma(${turma.id})">Editar Turma</button>
            <button onclick="excluirTurma(${turma.id})" style="background:#d33;margin-left:5px;">Excluir</button>
            <button onclick="adicionarAlunoNaTurma(${turma.id})" style="margin-left:5px;">+ Aluno</button>
            <table width="100%" style="margin-top:10px;border-collapse:collapse;">
                <thead>
                    <tr style="background:#f0f0f0;">
                        <th>Nome</th>
                        <th>NUIT</th>
                        <th>Email</th>
                        <th>Senha</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody id="alunos-turma-${turma.id}">
                </tbody>
            </table>
        `;
        container.appendChild(divTurma);

        const tbody = document.getElementById(`alunos-turma-${turma.id}`);
        if (turma.alunos.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#777;">Nenhum aluno nesta turma</td></tr>`;
        } else {
            turma.alunos.forEach(aluno => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${aluno.nome}</td>
                    <td>${aluno.nuit}</td>
                    <td>${aluno.email}</td>
                    <td>${aluno.senha}</td>
                    <td>
                        <button onclick="editarAluno(${turma.id}, ${aluno.id})">Editar</button>
                        <button onclick="excluirAluno(${turma.id}, ${aluno.id})" style="background:#d33;">Excluir</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }
    });
}

// 6. Adicionar nova turma
function adicionarTurma() {
    const nomeTurma = prompt("Nome da Turma (ex: Turma 12º A):");
    if (!nomeTurma) return;
    const curso = prompt("Nome do Curso (ex: Técnico de Informática):");
    if (!curso) return;

    const novaTurma = {
        id: dados.proximoIdTurma++,
        nomeTurma: nomeTurma,
        curso: curso,
        alunos: []
    };
    dados.turmas.push(novaTurma);
    salvar();
    listarTurmas();
}

// 7. Editar turma
function abrirEditarTurma(id) {
    const turma = dados.turmas.find(t => t.id === id);
    if (!turma) return;

    const novoNome = prompt("Novo nome da turma:", turma.nomeTurma);
    const novoCurso = prompt("Novo nome do curso:", turma.curso);

    if (novoNome) turma.nomeTurma = novoNome;
    if (novoCurso) turma.curso = novoCurso;

    salvar();
    listarTurmas();
}

// 8. Excluir turma
function excluirTurma(id) {
    if (confirm("Tem certeza que deseja excluir toda a turma e seus alunos?")) {
        dados.turmas = dados.turmas.filter(t => t.id !== id);
        salvar();
        listarTurmas();
    }
}

// 9. Adicionar aluno em uma turma específica
function adicionarAlunoNaTurma(turmaId) {
    const turma = dados.turmas.find(t => t.id === turmaId);
    if (!turma) return;

    const nome = prompt("Nome completo do aluno:");
    if (!nome) return;
    const nuit = prompt("NUIT do aluno:");
    const email = prompt("Email do aluno:");
    const senha = prompt("Senha do aluno (será usada para login do aluno no futuro):");

    const novoAluno = {
        id: dados.proximoIdAluno++,
        nome: nome,
        nuit: nuit || "",
        email: email || "",
        senha: senha || ""
    };

    turma.alunos.push(novoAluno);
    salvar();
    listarTurmas();
}

// 10. Editar aluno
function editarAluno(turmaId, alunoId) {
    const turma = dados.turmas.find(t => t.id === turmaId);
    const aluno = turma.alunos.find(a => a.id === alunoId);

    const novoNome = prompt("Novo nome:", aluno.nome);
    const novoNuit = prompt("Novo NUIT:", aluno.nuit);
    const novoEmail = prompt("Novo email:", aluno.email);
    const novaSenha = prompt("Nova senha (deixe em branco para manter):", aluno.senha);

    if (novoNome) aluno.nome = novoNome;
    if (novoNuit) aluno.nuit = novoNuit;
    if (novoEmail) aluno.email = novoEmail;
    if (novaSenha) aluno.senha = novaSenha;

    salvar();
    listarTurmas();
}

// 11. Excluir aluno
function excluirAluno(turmaId, alunoId) {
    if (confirm("Excluir este aluno?")) {
        const turma = dados.turmas.find(t => t.id === turmaId);
        turma.alunos = turma.alunos.filter(a => a.id !== alunoId);
        salvar();
        listarTurmas();
    }
}

// 12. Trocar senha do Admin
function trocarSenhaAdmin() {
    const atual = prompt("Senha atual:");
    if (atual !== dados.admin.password) {
        alert("Senha atual incorreta!");
        return;
    }
    const nova = prompt("Nova senha:");
    if (nova && nova.length >= 4) {
        dados.admin.password = nova;
        salvar();
        alert("Senha alterada com sucesso!");
    } else {
        alert("Senha muito curta ou cancelada.");
    }
}


document.addEventListener("DOMContentLoaded", function () {
    
    if (estaLogado()) {
        mostrarPainelAdmin();
    }

    // Evento do formulário de login
    const formLogin = document.getElementById("form-login");
    if (formLogin) {
        formLogin.addEventListener("submit", function (e) {
            e.preventDefault();
            const user = document.getElementById("admin-user").value;
            const pass = document.getElementById("admin-pass").value;
            loginAdmin(user, pass);
        });
    }
});
// dados.js
let preInscricoes = [];

function salvarPreInscricao(dadosAluno) {
    preInscricoes.push(dadosAluno);
    console.log('Pré-inscrições cadastradas:', preInscricoes);
}