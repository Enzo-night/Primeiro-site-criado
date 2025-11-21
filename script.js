document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector('.card-container');
    const searchInput = document.getElementById('input-busca');
    const searchForm = document.querySelector('form[role="search"]');
    const header = document.querySelector('header');
    let allData = [];

    // Função para criar o HTML de um card
    const createCard = (item) => `
        <article class="card">
            <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="card-link">
                <div class="card-content">
                    <h2>${item.nome}</h2>
                    <p>${item.descricao}</p>
                    <p><strong>Ano de criação:</strong> ${item.ano}</p>
                    <span class="saiba-mais-link">Saiba mais <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-up-right-square" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M15 2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2zM0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm5.854 8.854a.5.5 0 0 0 .708 0L14 4.707V7.5a.5.5 0 0 0 1 0V3.5a.5.5 0 0 0-.5-.5H9a.5.5 0 0 0 0 1h2.793L4.146 11.146a.5.5 0 0 0 .708.708z"/></svg></span>
                </div>
            </a>
        </article>
    `;

    // Função para renderizar os cards na página
    const renderCards = (data) => {
        if (data.length === 0) {
            cardContainer.innerHTML = '<p>Nenhuma linguagem encontrada.</p>';
            return;
        }
        cardContainer.innerHTML = data.map(createCard).join('');

        // Adiciona a animação em cascata
        const cards = cardContainer.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.07}s`;
        });
    };

    // Carregar dados do JSON
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            allData = data;
            renderCards(allData);
        })
        .catch(error => {
            console.error('Erro ao carregar os dados:', error);
            cardContainer.innerHTML = '<p>Ocorreu um erro ao carregar as informações. Tente novamente mais tarde.</p>';
        });

    // Função de busca
    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredData = allData.filter(item =>
            item.nome.toLowerCase().includes(searchTerm) ||
            item.descricao.toLowerCase().includes(searchTerm)
        );
        renderCards(filteredData);
    };

    // Event Listeners
    searchInput.addEventListener('input', handleSearch);

    // Prevenir o comportamento padrão de submit do formulário
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    // Adicionar sombra no header ao rolar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});