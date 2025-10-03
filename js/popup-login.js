document.addEventListener('DOMContentLoaded', () => {
    const linksDosProdutos = document.querySelectorAll('.card-link');
    const popup = document.getElementById('popup-acesso-negado');

    if (!popup) {
        console.error('Elemento do popup não encontrado.');
        return;
    }

    linksDosProdutos.forEach(link => {
        link.addEventListener('click', (event) => {
            const usuarioLogado = localStorage.getItem('sessionToken');

            if (usuarioLogado) {
                return;
            } else {
                
                event.preventDefault();

                popup.classList.add('popup-ativo');
            }
        });
    });

    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.classList.remove('popup-ativo');
        }
    });
});