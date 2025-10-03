document.addEventListener('DOMContentLoaded', function () {
  const carousels = document.querySelectorAll('.carrossel-container');

  carousels.forEach(carousel => {
    let slideAtual = 0;
    const cards = carousel.querySelectorAll('.card-produto');
    const setaDireita = carousel.querySelector('.seta.direita');
    const setaEsquerda = carousel.querySelector('.seta.esquerda');

    if (cards.length === 0) {
      return;
    }

    function mostrarSlide(index) {
      cards.forEach((card, i) => {
        card.classList.toggle('ativo', i === index);
      });
    }

    function avancarSlide() {
      slideAtual = (slideAtual + 1) % cards.length;
      mostrarSlide(slideAtual);
    }

    function voltarSlide() {
      slideAtual = (slideAtual - 1 + cards.length) % cards.length;
      mostrarSlide(slideAtual);
    }

    if (setaDireita) {
        setaDireita.addEventListener('click', avancarSlide);
    }
    if (setaEsquerda) {
        setaEsquerda.addEventListener('click', voltarSlide);
    }
    

    mostrarSlide(slideAtual);
  });
});