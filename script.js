/* ================================================
   PORTFÓLIO – VITOR HENRIQUE
   JavaScript puro (sem frameworks ou bibliotecas)
   Responsável por:
     1. Alternância de tema claro/escuro (com persistência)
     2. Menu hamburguer (mobile)
     3. Animação das barras de idiomas
     4. Validação e envio simulado do formulário
   ================================================ */

/* ---- 1. ALTERNÂNCIA DE TEMA CLARO / ESCURO ----
   A preferência é salva no localStorage para que
   o tema escolhido persista ao navegar entre páginas
   e ao reabrir o site.

   Lógica:
   - Tema escuro (padrão): body sem classe extra, ícone 🌙
   - Tema claro:            body com classe "tema-claro", ícone ☀️  */

var btnTema = document.getElementById('btn-tema');

/* Aplica o tema salvo assim que a página carrega,
   evitando o "flash" do tema errado */
(function aplicarTemaSalvo() {
  if (localStorage.getItem('tema') === 'claro') {
    document.body.classList.add('tema-claro');
  }
})();

if (btnTema) {
  /* Atualiza o ícone conforme o tema atual */
  function atualizarIconeTema() {
    var temaClaro = document.body.classList.contains('tema-claro');
    btnTema.textContent  = temaClaro ? '☀️' : '🌙';
    btnTema.setAttribute('aria-label', temaClaro ? 'Alternar para tema escuro' : 'Alternar para tema claro');
  }

  /* Inicializa o ícone correto ao carregar */
  atualizarIconeTema();

  /* Alterna o tema ao clicar no botão */
  btnTema.addEventListener('click', function () {
    document.body.classList.toggle('tema-claro');

    /* Persiste a escolha no localStorage */
    var temaAtual = document.body.classList.contains('tema-claro') ? 'claro' : 'escuro';
    localStorage.setItem('tema', temaAtual);

    atualizarIconeTema();
  });
}

/* ---- 2. MENU HAMBURGUER ----
   Controla a abertura/fechamento do menu
   em dispositivos móveis (telas < 768px).
   Os elementos só existem em determinadas páginas,
   por isso verificamos null antes de usar. */

var hamburger = document.getElementById('hamburger');
var navLinks   = document.getElementById('nav-links');

if (hamburger && navLinks) {

  /* Alterna as classes 'aberto' no botão e na lista de links */
  hamburger.addEventListener('click', function () {
    var estaAberto = navLinks.classList.toggle('aberto');
    hamburger.classList.toggle('aberto', estaAberto);

    /* Atualiza aria-expanded para acessibilidade */
    hamburger.setAttribute('aria-expanded', estaAberto ? 'true' : 'false');
  });

  /* Fecha o menu ao clicar em qualquer link (navegação para outra página) */
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('aberto');
      hamburger.classList.remove('aberto');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Fecha o menu ao clicar fora dele */
  document.addEventListener('click', function (evento) {
    var clicouFora = !hamburger.contains(evento.target) && !navLinks.contains(evento.target);
    if (clicouFora) {
      navLinks.classList.remove('aberto');
      hamburger.classList.remove('aberto');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}


/* ---- 3. ANIMAÇÃO DAS BARRAS DE IDIOMAS ----
   Cada barra tem o atributo data-nivel com o valor em %.
   Usamos IntersectionObserver para animar somente quando
   o elemento entra na área visível da tela (lazy animation). */

var barras = document.querySelectorAll('.barra-fill');

if (barras.length > 0) {
  var observer = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        var barra = entrada.target;
        var nivel = barra.getAttribute('data-nivel') || '0';
        /* Aplica a largura para disparar a transição CSS */
        barra.style.width = nivel + '%';
        /* Deixa de observar após animar (anima apenas uma vez) */
        observer.unobserve(barra);
      }
    });
  }, { threshold: 0.3 });

  barras.forEach(function (barra) {
    observer.observe(barra);
  });
}


/* ---- 4. VALIDAÇÃO E ENVIO SIMULADO DO FORMULÁRIO ----
   Verifica os três campos obrigatórios:
     - nome:     não pode ser vazio
     - e-mail:   deve ter formato válido (regex)
     - mensagem: não pode ser vazia
   Se válido, exibe o modal de confirmação e limpa os campos.
   Se inválido, exibe mensagem de erro abaixo de cada campo. */

var formulario = document.getElementById('form-contato');

if (formulario) {

  formulario.addEventListener('submit', function (evento) {
    /* Impede o comportamento padrão (recarregar a página) */
    evento.preventDefault();

    /* Captura os valores dos campos */
    var campoNome     = document.getElementById('nome');
    var campoEmail    = document.getElementById('email');
    var campoMensagem = document.getElementById('mensagem');

    var nome     = campoNome.value.trim();
    var email    = campoEmail.value.trim();
    var mensagem = campoMensagem.value.trim();

    /* Expressão regular para validar formato de e-mail */
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var valido = true;  /* flag que indica se todos os campos passaram */

    /* Valida o campo Nome */
    if (nome === '') {
      mostrarErro(campoNome, 'erro-nome', 'Por favor, informe seu nome.');
      valido = false;
    } else {
      limparErro(campoNome, 'erro-nome');
    }

    /* Valida o campo E-mail (vazio ou formato inválido) */
    if (email === '') {
      mostrarErro(campoEmail, 'erro-email', 'Por favor, informe seu e-mail.');
      valido = false;
    } else if (!regexEmail.test(email)) {
      mostrarErro(campoEmail, 'erro-email', 'Informe um e-mail válido (ex: usuario@dominio.com).');
      valido = false;
    } else {
      limparErro(campoEmail, 'erro-email');
    }

    /* Valida o campo Mensagem */
    if (mensagem === '') {
      mostrarErro(campoMensagem, 'erro-mensagem', 'Por favor, escreva uma mensagem.');
      valido = false;
    } else {
      limparErro(campoMensagem, 'erro-mensagem');
    }

    /* Se todos os campos são válidos, simula o envio */
    if (valido) {
      /* Limpa todos os campos do formulário */
      formulario.reset();

      /* Exibe o modal de confirmação */
      var modalOverlay = document.getElementById('modal-overlay');
      if (modalOverlay) {
        modalOverlay.classList.add('visivel');
      }
    }
  });

  /* Botão de fechar o modal */
  var btnFechar = document.getElementById('btn-fechar');
  var modalOverlay = document.getElementById('modal-overlay');

  if (btnFechar && modalOverlay) {
    btnFechar.addEventListener('click', function () {
      modalOverlay.classList.remove('visivel');
    });

    /* Fecha o modal ao clicar fora da caixa branca */
    modalOverlay.addEventListener('click', function (evento) {
      if (evento.target === modalOverlay) {
        modalOverlay.classList.remove('visivel');
      }
    });

    /* Fecha o modal ao pressionar Escape */
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && modalOverlay.classList.contains('visivel')) {
        modalOverlay.classList.remove('visivel');
      }
    });
  }
}


/* ---- Funções auxiliares de validação ---- */

/* Exibe mensagem de erro e marca o campo como inválido */
function mostrarErro(campo, idErro, mensagem) {
  campo.classList.add('invalido');
  var spanErro = document.getElementById(idErro);
  if (spanErro) spanErro.textContent = mensagem;
}

/* Remove a marcação de erro do campo */
function limparErro(campo, idErro) {
  campo.classList.remove('invalido');
  var spanErro = document.getElementById(idErro);
  if (spanErro) spanErro.textContent = '';
}
