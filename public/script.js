// ============================================================================
// CADASTRO
// ============================================================================

// Apenas roda o que for da página de Cadastro
if (document.getElementById('formCadastro')) {
    document.getElementById('formCadastro').addEventListener('submit', function (event) {
        if (!validarCadastro()) {
            event.preventDefault();
            alert("Corrija os erros.");
        }
    });

    document.getElementById('nome').addEventListener('blur', validarNome);
    document.getElementById('username').addEventListener('blur', validarUsuario);
    document.getElementById('role').addEventListener('blur', validarPerfil);
    document.getElementById('email').addEventListener('blur', validarEmail);
    document.getElementById('senha').addEventListener('blur', validarSenha);
    document.getElementById('confirma-senha').addEventListener('blur', validarConfirmaSenha);
}

function validarNome() {
    const campo = document.getElementById('nome');
    const nome = campo.value;
    const erro = document.getElementById('nomeErro');

    if (nome.trim() === '') {
        erro.innerText = 'O nome completo é obrigatório.';
        campo.classList.add('invalido');
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarPerfil() {
    const campo = document.getElementById('role');
    const role = campo.value;
    const erro = document.getElementById('perfilErro');

    if (role.trim() === '') {
        erro.innerText = 'Selecione uma opção de perfil.';
        campo.classList.add('invalido');
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarUsuario() {
    const campo = document.getElementById('username');
    const username = campo.value;
    const erro = document.getElementById('usuarioErro');

    if (username.trim() === '') {
        erro.innerText = 'O nome de usuário é obrigatório.';
        campo.classList.add('invalido');
        return false;
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        erro.innerText = 'Use apenas letras, números e _ (sem espaços ou símbolos).';
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarEmail() {
    const campo = document.getElementById('email');
    const email = campo.value;
    const erro = document.getElementById('emailErro');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === '') {
        erro.innerText = 'O e-mail é obrigatório.';
        campo.classList.add('invalido');
        return false;
    } else if (!emailRegex.test(email)) {
        erro.innerText = 'Insira um e-mail válido (ex: nome@dominio.com).';
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarSenha() {
    const campo = document.getElementById('senha');
    const senha = campo.value;
    const erro = document.getElementById('senhaErro');
    const temLetra = /[a-zA-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);

    if (senha === '') {
        erro.innerText = 'A senha é obrigatória.';
        campo.classList.add('invalido');
        return false;
    } else if (senha.length < 8) {
        erro.innerText = 'A senha deve ter no mínimo 8 caracteres.';
        campo.classList.remove('invalido');
        return false;
    } else if (!temLetra || !temNumero) {
        erro.innerText = 'A senha deve conter pelo menos uma letra e um número.';
        campo.classList.remove('invalido');
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarConfirmaSenha() {
    const campo = document.getElementById('senha');
    const senha = campo.value;
    const confirmaSenha = document.getElementById('confirma-senha').value;
    const erro = document.getElementById('confirmaSenhaErro');

    if (confirmaSenha === '') {
        erro.innerText = 'Por favor, confirme sua senha.';
        campo.classList.add('invalido');
        return false;
    } else if (senha !== confirmaSenha) {
        erro.innerText = 'As senhas não coincidem.';
        campo.classList.remove('invalido');
        return false;
    }

    erro.innerText = '';
    campo.classList.remove('invalido');
    return true;
}

function validarCadastro() {
    // Executa todas as funções. O operador "&" garante que TODAS rodem
    // (se usássemos "&&", a execução pararia no primeiro erro encontrado)
    let n = validarNome();
    let u = validarUsuario();
    let p = validarPerfil();
    let e = validarEmail();
    let s = validarSenha();
    let c = validarConfirmaSenha();

    return n && u && e && s && c && p;
}


// ============================================================================
// LOGIN
// ============================================================================

if (document.getElementById('formLogin')) {
    const formLogin = document.getElementById('formLogin');

    // Cria ouvintes de 'blur' específicos para a página de login
    document.getElementById('username').addEventListener('blur', validarUsuarioLogin);
    document.getElementById('senha').addEventListener('blur', validarSenhaLogin);

    formLogin.addEventListener('submit', function (event) {
        event.preventDefault(); // Impede a página de recarregar

        // Executa as duas validações antes de entrar
        let usuarioValido = validarUsuarioLogin();
        let senhaValida = validarSenhaLogin();

        if (usuarioValido && senhaValida) {
            formLogin.submit();
        } else {
            alert("Por favor, preencha os dados de login corretamente.");
        }
    });
}

function validarUsuarioLogin() {
    const campo = document.getElementById('username');
    const erro = document.getElementById('usuarioErro');

    if (campo.value.trim() === '') {
        erro.innerText = 'O nome de usuário é obrigatório.';
        return false;
    }

    erro.innerText = ''; // Limpa o erro se digitou algo
    return true;
}

function validarSenhaLogin() {
    const campo = document.getElementById('senha');
    const erro = document.getElementById('senhaErro');

    if (campo.value === '') {
        erro.innerText = 'A senha é obrigatória.';
        return false;
    }

    erro.innerText = ''; // Limpa o erro se digitou algo
    return true;
}

function validarLogin() {
    let u = validarUsuarioLogin();
    let s = validarSenhaLogin();

    return u && s;
}


// ============================================================================
// GERENCIAMENTO DE QUESTÕES
// ============================================================================

function validarQuestao() {
    const enunciado = document.getElementById('campoEnunciado');
    const erro = document.getElementById('erroEnunciado');

    if (!enunciado || enunciado.value.trim() === '') {
        if (erro) erro.innerText = 'Campo obrigatório.';
        return false;
    }

    if (erro) erro.innerText = '';
    return true;
}

function validarCampoAlternativa(idCampo, idErro, letra) {
    const campo = document.getElementById(idCampo);
    const erro = document.getElementById(idErro);

    // Se o campo não existir na página, não faz nada
    if (!campo) return true;

    if (campo.value.trim() === '') {
        erro.innerText = 'A alternativa ' + letra + ' é obrigatória.';
        return false;
    }

    erro.innerText = ''; // Limpa o erro se o usuário digitou algo
    return true;
}

function alternarTipo() {
    const tipo = document.getElementById('tipoQuestao').value; // "2" ou "4"
    const containerCD = document.getElementById('containerAlternativasCD');
    const optC = document.getElementById('opt-gabarito-c');
    const optD = document.getElementById('opt-gabarito-d');
    const gabarito = document.getElementById('resposta-correta');

    if (tipo === '2') {
        // Esconde os campos C e D
        containerCD.style.display = 'none';

        optC.hidden = true;
        optC.disabled = true;
        optD.hidden = true;
        optD.disabled = true;

        // Se o gabarito estava marcado em C ou D, volta pra A
        if (gabarito.value === 'alt-c' || gabarito.value === 'alt-d') {
            gabarito.value = 'alt-a';
        }

        document.getElementById('altCErro').innerText = '';
        document.getElementById('altDErro').innerText = '';
    } else {
        // tipo === '4'
        containerCD.style.display = 'block';
        optC.hidden = false;
        optC.disabled = false;
        optD.hidden = false;
        optD.disabled = false;
    }
}

// Validação unificada do botão "Cadastrar"
if (document.getElementById('formQuestao')) {
    document.getElementById('formQuestao').addEventListener('submit', function (event) {
        event.preventDefault(); // Impede o envio imediato

        const enunciado = document.getElementById('campoEnunciado');
        const erroEnunciado = document.getElementById('erroEnunciado');
        const tipo = document.getElementById('tipoQuestao').value;

        // 1. Validar o enunciado (sempre)
        let enunciadoValido = false;
        if (enunciado.value.trim() === '') {
            erroEnunciado.innerText = 'Você precisa digitar o enunciado da questão!';
        } else {
            erroEnunciado.innerText = '';
            enunciadoValido = true;
        }

        let alternativasValidas = true;

        if (tipo === '4') {
            let a = validarCampoAlternativa('alt-a', 'altAErro', 'A');
            let b = validarCampoAlternativa('alt-b', 'altBErro', 'B');
            let c = validarCampoAlternativa('alt-c', 'altCErro', 'C');
            let d = validarCampoAlternativa('alt-d', 'altDErro', 'D');

            alternativasValidas = (a && b && c && d);
        }

        if (tipo === '2') {
            let a = validarCampoAlternativa('alt-a', 'altAErro', 'A');
            let b = validarCampoAlternativa('alt-b', 'altBErro', 'B');

            alternativasValidas = (a && b);
        }

        if (enunciadoValido && alternativasValidas) {
            alert('Questão cadastrada com sucesso!');
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    });
}


// ============================================================================
// REDIRECIONAMENTO DE BOTÕES
// ============================================================================

if (document.getElementById('red-to-opcoes')) {
    console.log("Botão de redirecionamento encontrado.");
}

if (document.getElementById('red-to-quiz')) {
    const botao = document.getElementById("red-to-quiz");

    function redirecionar() {
        window.location.href = "quiz.html";
    }

    botao.addEventListener("click", redirecionar);
}

if (document.getElementById('red-to-hospedar')) {
    const botao = document.getElementById("red-to-hospedar");

    function redirecionar() {
        window.location.href = "hospedar.html";
    }

    botao.addEventListener("click", redirecionar);
}


// ============================================================================
// HOSPEDAGEM DE PARTIDA
// ============================================================================

// Adicionar questões à página de hospedagem
if (document.getElementById('formHospedar')) {
    const quant = document.getElementById('qtd-questao');
    const container = document.getElementById('container-questoes');

    // 1. GERAÇÃO DINÂMICA DOS CARDS (O que você já fez)
    quant.addEventListener('input', function () {
        const qtd = this.value;
        const quantidade = parseInt(qtd);

        container.innerHTML = '';

        for (let i = 1; i <= quantidade; i++) {
            // Injeta o html de cada card no container do hospedar.html
            const cardHTML = `
                <article class="cartao" style="margin-bottom: 20px;">
                    <div class="alternativas">
                        <h2>Posição ${i}</h2>
                        <h3 style="font-size: 16px; color: #666; margin-bottom: 15px;">
                            Selecione qual questão do seu banco ocupará este lugar no quiz.
                        </h3>

                        <div class="campo">
                            <select class="input-estilizado" name="questao_posicao_${i}">
                                <option value="">-- Escolha uma questão --</option>
                                <option value="q1">Questão de Exemplo 1 (História)</option>
                                <option value="q2">Questão de Exemplo 2 (Geografia)</option>
                                <option value="q3">Questão de Exemplo 3 (Matemática)</option>
                            </select>
                        </div>
                    </div>
                </article>
            `;
            container.innerHTML += cardHTML;
        }
    });

    // Verificação de formulário
    const formHospedar = document.getElementById('formHospedar');

    formHospedar.addEventListener('submit', function (event) {
        event.preventDefault();

        const seletores = container.querySelectorAll('select');
        let todasPreenchidas = true;

        if (seletores.length === 0) {
            todasPreenchidas = false;
        }

        seletores.forEach(function (select) {
            if (select.value === '') {
                todasPreenchidas = false;
                select.style.borderColor = 'red';
            } else {
                select.style.borderColor = '#e1d5f5';
            }
        });

        // Decisão baseada na verificação
        if (todasPreenchidas === false) {
            alert("Ainda falta selecionar questões para o quiz.");
        } else {
            alert("Sucesso!");
        }
    });
}


// ============================================================================
// QUIZ (JOGO)
// ============================================================================

if (document.getElementById('formQuiz')) {
    const formQuiz = document.getElementById('formQuiz');

    formQuiz.addEventListener('submit', function (event) {
        event.preventDefault();

        const questoes = formQuiz.querySelectorAll('.alternativas');
        let tudoSelecionado = true;

        questoes.forEach(function (questao) {
            const marcado = questao.querySelector('input[type="radio"]:checked');

            if (!marcado) {
                tudoSelecionado = false;
                questao.classList.add('nao-respondida');
            } else {
                questao.classList.remove('nao-respondida');
            }
        });

        if (tudoSelecionado === false) {
            alert("Responda todas as questões.");
        } else {
            alert("Sucesso!");
        }
    });
}


// ============================================================================
// PRÉ-VISUALIZAÇÃO / EDIÇÃO DO QUIZ
// ============================================================================

const quantidadeInputQuiz = document.getElementById('quantidade_questoes');
const containerQuestoesQuiz = document.getElementById('container-questoes-editor');

function criarCartaoQuestaoQuiz(indice) {
    const letras = ['A', 'B', 'C', 'D'];
    const article = document.createElement('article');
    article.className = 'cartao cartao-edicao-questao';
    article.dataset.indice = indice;

    let alternativas = '';
    letras.forEach(function (letra, ordemIndice) {
        const numeroAlternativa = ordemIndice + 1;
        alternativas += `
            <div class="linha-alternativa-editor">
                <label for="questao_${indice}_alternativa_${numeroAlternativa}">
                    <strong>${letra})</strong>
                </label>
                <input
                    type="text"
                    id="questao_${indice}_alternativa_${numeroAlternativa}"
                    name="questao_${indice}_alternativa_${numeroAlternativa}"
                    maxlength="255"
                    required
                >
                <label class="botao-gabarito" title="Marcar alternativa ${letra} como correta">
                    <input
                        type="radio"
                        name="questao_${indice}_gabarito"
                        value="${numeroAlternativa}"
                        ${ordemIndice === 0 ? 'checked' : ''}
                        required
                    >
                    <span>Correta</span>
                </label>
            </div>
        `;
    });

    article.innerHTML = `
        <h3 class="qu">Questão ${indice}</h3>
        <div class="campo">
            <label for="questao_${indice}_enunciado">Enunciado</label>
            <textarea
                id="questao_${indice}_enunciado"
                name="questao_${indice}_enunciado"
                rows="3"
                minlength="5"
                required
            ></textarea>
        </div>
        <div class="editor-alternativas">${alternativas}</div>
    `;
    return article;
}

if (quantidadeInputQuiz && containerQuestoesQuiz) {
    quantidadeInputQuiz.addEventListener('input', function () {
        const quantidade = Math.min(
            15,
            Math.max(1, Number(quantidadeInputQuiz.value) || 1)
        );
        quantidadeInputQuiz.value = quantidade;

        const cards = Array.from(
            containerQuestoesQuiz.querySelectorAll('.cartao-edicao-questao')
        );
        while (cards.length > quantidade) {
            cards.pop().remove();
        }
        while (containerQuestoesQuiz.children.length < quantidade) {
            containerQuestoesQuiz.appendChild(
                criarCartaoQuestaoQuiz(containerQuestoesQuiz.children.length + 1)
            );
        }
    });
}
