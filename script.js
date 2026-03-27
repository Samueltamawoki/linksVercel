const el = id => document.getElementById(id);

// 1. Função de Boas-Vindas com Interatividade
const carregarBoasVindas = () => {
    const nome = localStorage.nome1 || "Samuel";
    const hora = new Date().getHours();
    let saudacao = "Bom dia";

    if (hora >= 12 && hora < 18) saudacao = "Boa tarde";
    else if (hora >= 18) saudacao = "Boa noite";

    const titulo = el('mainTitle');
    titulo.innerText = `${saudacao}, ${nome}!`;
    titulo.style.cursor = "pointer";
    titulo.title = "Clique para alterar seu nome";

    // Easter Egg: Permite alterar o nome ao clicar no título
    titulo.onclick = () => {
        const novoNome = prompt("Como deseja ser chamado?");
        if (novoNome) {
            localStorage.nome1 = novoNome;
            carregarBoasVindas();
        }
    };
};

// 2. Animação de entrada dos cards (efeito cascata)
const animarCards = () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        // Estado inicial (invisível e um pouco abaixo)
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.5s ease";

        // Aplica o efeito com um atraso baseado no índice do card
        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150); 
    });
};

// 3. Sistema de Filtro/Busca em tempo real
const configurarFiltro = () => {
    const inputBusca = el('busca');
    if (!inputBusca) return;

    inputBusca.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card');

        cards.forEach(card => {
            const titulo = card.querySelector('.card-title').innerText.toLowerCase();
            const desc = card.querySelector('.card-desc').innerText.toLowerCase();
            
            // Verifica se o termo está no título ou na descrição
            const corresponde = titulo.includes(termo) || desc.includes(termo);
            
            card.style.display = corresponde ? "flex" : "none";
        });
    });
};

// Inicialização de todas as funções ao carregar a página
window.onload = () => {
    carregarBoasVindas();
    animarCards();
    configurarFiltro();
};