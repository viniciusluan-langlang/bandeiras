// Dados das bandeiras
const flagsData = [
    {
        name: 'Brasil',
        code: 'BR',
        region: 'americas',
        description: 'Verde, amarelo, azul e branco',
        image: 'https://flagcdn.com/w320/br.png'
    },
    {
        name: 'Portugal',
        code: 'PT',
        region: 'europe',
        description: 'Verde, vermelho e branco',
        image: 'https://flagcdn.com/w320/pt.png'
    },
    {
        name: 'Japão',
        code: 'JP',
        region: 'asia',
        description: 'Branco com círculo vermelho',
        image: 'https://flagcdn.com/w320/jp.png'
    },
    {
        name: 'Itália',
        code: 'IT',
        region: 'europe',
        description: 'Verde, branco e vermelho',
        image: 'https://flagcdn.com/w320/it.png'
    },
    {
        name: 'Espanha',
        code: 'ES',
        region: 'europe',
        description: 'Vermelho e amarelo',
        image: 'https://flagcdn.com/w320/es.png'
    },
    {
        name: 'França',
        code: 'FR',
        region: 'europe',
        description: 'Azul, branco e vermelho',
        image: 'https://flagcdn.com/w320/fr.png'
    },
    {
        name: 'Alemanha',
        code: 'DE',
        region: 'europe',
        description: 'Preto, vermelho e ouro',
        image: 'https://flagcdn.com/w320/de.png'
    },
    {
        name: 'Reino Unido',
        code: 'GB',
        region: 'europe',
        description: 'Union Jack - azul, vermelho e branco',
        image: 'https://flagcdn.com/w320/gb.png'
    },
    {
        name: 'Argentina',
        code: 'AR',
        region: 'americas',
        description: 'Azul, branco e azul com sol',
        image: 'https://flagcdn.com/w320/ar.png'
    },
    {
        name: 'Canadá',
        code: 'CA',
        region: 'americas',
        description: 'Vermelho, branco e folha de maple',
        image: 'https://flagcdn.com/w320/ca.png'
    },
    {
        name: 'Egito',
        code: 'EG',
        region: 'africa',
        description: 'Vermelho, branco e preto com águia',
        image: 'https://flagcdn.com/w320/eg.png'
    },
    {
        name: 'África do Sul',
        code: 'ZA',
        region: 'africa',
        description: 'Arco-íris de cores',
        image: 'https://flagcdn.com/w320/za.png'
    },
    {
        name: 'Austrália',
        code: 'AU',
        region: 'oceania',
        description: 'Azul com cruz de estrelas',
        image: 'https://flagcdn.com/w320/au.png'
    },
    {
        name: 'Nova Zelândia',
        code: 'NZ',
        region: 'oceania',
        description: 'Azul com cruz de estrelas',
        image: 'https://flagcdn.com/w320/nz.png'
    },
    {
        name: 'China',
        code: 'CN',
        region: 'asia',
        description: 'Vermelho com estrelas amarelas',
        image: 'https://flagcdn.com/w320/cn.png'
    },
    {
        name: 'Índia',
        code: 'IN',
        region: 'asia',
        description: 'Laranja, branco e verde com roda azul',
        image: 'https://flagcdn.com/w320/in.png'
    }
];

let currentFilter = 'all';
let currentSearch = '';

// Elementos do DOM
const flagsGrid = document.getElementById('flagsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

// Event Listeners
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    renderFlags();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderFlags();
    });
});

// Funções
function filterFlags() {
    return flagsData.filter(flag => {
        const matchesSearch = flag.name.toLowerCase().includes(currentSearch) ||
                            flag.code.toLowerCase().includes(currentSearch) ||
                            flag.description.toLowerCase().includes(currentSearch);
        const matchesFilter = currentFilter === 'all' || flag.region === currentFilter;
        return matchesSearch && matchesFilter;
    });
}

function renderFlags() {
    const filtered = filterFlags();
    
    if (filtered.length === 0) {
        flagsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    flagsGrid.innerHTML = filtered.map(flag => `
        <div class="flag-card" data-country="${flag.name}">
            <img src="${flag.image}" alt="Bandeira de ${flag.name}" class="flag-image" 
                 onerror="this.src='https://via.placeholder.com/320x180?text=${flag.name}'">
            <div class="flag-content">
                <h2 class="flag-name">${flag.name}</h2>
                <span class="flag-region">${getRegionLabel(flag.region)}</span>
                <p class="flag-description">${flag.description}</p>
                <span class="flag-code">${flag.code}</span>
            </div>
        </div>
    `).join('');

    // Adicionar efeito de clique
    document.querySelectorAll('.flag-card').forEach(card => {
        card.addEventListener('click', () => {
            const country = card.dataset.country;
            console.log(`Você clicou em: ${country}`);
        });
    });
}

function getRegionLabel(region) {
    const labels = {
        americas: '🌎 Américas',
        europe: '🇪🇺 Europa',
        asia: '🌏 Ásia',
        africa: '🌍 África',
        oceania: '🏝️ Oceania'
    };
    return labels[region] || region;
}

// Inicializar
renderFlags();
