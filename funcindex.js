const fotoCards = document.querySelectorAll('.fotoCard');
const modais = document.querySelectorAll('.modal');
const modaisImg = document.querySelectorAll('.modal-conteudo');
const fecharBtns = document.querySelectorAll('.fechar');
const btnVisitas = document.querySelectorAll('.btn-visita');  // Seleciona todos os botões "Solicitar Visita"
const mensagem = document.getElementById('mensagem-cadastro');

fotoCards.forEach((fotoCard) => {
  fotoCard.addEventListener('click', () => {
    const modal = document.querySelector('.modal');
    const modalImg = modal.querySelector('.modal-conteudo');
    modal.style.display = 'flex';
    modalImg.src = fotoCard.src;
  });
});
const fecharBtn = document.querySelector('.fechar');
fecharBtn.addEventListener('click', () => {
  document.querySelector('.modal').style.display = 'none';
});

// Fecha o modal ao clicar fora da foto
modais.forEach((modal, index) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';  // Fecha o modal se clicar fora da imagem
    }
  });
});

// Adiciona evento de clique em cada botão "Solicitar Visita"
btnVisitas.forEach((btnVisita) => {
  btnVisita.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });  // Faz o scroll até o topo da página

    // Alterar o texto da mensagem para indicar que é necessário se cadastrar
    mensagem.textContent = "Para solicitar visita, é necessário se cadastrar.";

    // Exibe a mensagem de cadastro
    mensagem.style.display = 'block';

    // Oculta a mensagem após 3 segundos
    setTimeout(() => {
      mensagem.style.display = 'none';
    }, 3000);
  });
});


const btnCaracteristicas = document.querySelectorAll('.btn-caracteristicas');

btnCaracteristicas.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Pega o card pai do botão clicado
    const card = btn.closest('.card');
    
    // Encontra a div .detalhes dentro desse card
    const detalhes = card.querySelector('.detalhes');
    
    // Alterna a visibilidade da div detalhes
    if (detalhes.style.display === 'block') {
      detalhes.style.display = 'none';
      btn.textContent = 'Ver Características';
    } else {
      detalhes.style.display = 'block';
      btn.textContent = 'Esconder Características';
    }
  });
});






const todosCards = document.querySelectorAll('.card');
const btnVerMais = document.getElementById('verMaisBtn');


let cardsVisiveis = 6; // quantos aparecem por vez

// Pega os selects do filtro
const selectEspecie = document.getElementById("especie");
const selectGenero = document.getElementById("genero");

// Retorna apenas os cards que batem com o filtro
function getCardsFiltrados() {
  return Array.from(todosCards).filter(card => {
    const especie = card.getAttribute("data-especie");
    const genero = card.getAttribute("data-genero");

    return (
      (selectEspecie.value === "todos" || selectEspecie.value === especie) &&
      (selectGenero.value === "todos" || selectGenero.value === genero)
    );
  });
}

// Mostra os cards filtrados, respeitando o limite de "ver mais"
function mostrarCards() {
  const cardsFiltrados = getCardsFiltrados();

  // esconde todos primeiro
  todosCards.forEach(c => c.style.display = "none");

  // mostra só a quantidade permitida
  cardsFiltrados.slice(0, cardsVisiveis).forEach(c => {
    c.style.display = "block";
  });

  // botão aparece só se ainda tiver mais pra mostrar
  if (cardsVisiveis >= cardsFiltrados.length) {
    btnVerMais.style.display = "none";
  } else {
    btnVerMais.style.display = "block";
  }
}

// Aumenta a quantidade visível e atualiza
btnVerMais.addEventListener("click", () => {
  cardsVisiveis += 6;
  mostrarCards();
});

// Quando mudar filtro, reseta pra 6
function filtrar() {
  cardsVisiveis = 6;
  mostrarCards();
}

selectEspecie.addEventListener("change", filtrar);
selectGenero.addEventListener("change", filtrar);

// Inicializa
mostrarCards();
