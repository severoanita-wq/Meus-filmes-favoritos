/**
 * CineStream - Lógica da Aplicação
 */

// Banco de dados simulado de filmes
const movies = [
  {
    id: 0,
    title: "Enrolados",
    year: 2010,
    duration: "1h 40min",
    rating: 7.7,
    category: "Animação",
    tags: ["Aventura", "Fantasia", "Musical", "Família"],
    desc: "A jovem Rapunzel foi mantida presa em uma torre por toda a sua vida. Quando o ladrão Flynn Rider se refugia em sua torre, ela o convence a guiá-la até o reino para ver as lanternas flutuantes.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Tangled_poster.jpg/220px-Tangled_poster.jpg",
    localThumb: "enrolados-poster.jpg",
    videoUrl: "https://www.youtube.com/embed/MXCqOhoO8mI?autoplay=1"
  },
  {
    id: 1,
    title: "Frozen: Uma Aventura Congelante",
    year: 2013,
    duration: "1h 42min",
    rating: 7.4,
    category: "Animação",
    tags: ["Aventura", "Fantasia", "Musical"],
    desc: "Acompanhada por um vendedor de gelo, a jovem e destemida Anna parte em uma jornada perigosa para encontrar sua irmã Elsa e acabar com o terrível feitiço de inverno eterno.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/d/d4/Frozen_2013_poster.jpg",
    videoUrl: "https://www.youtube.com/embed/S2LKIQabmhQ?autoplay=1"
  },
  {
    id: 2,
    title: "Moana: Um Mar de Aventuras",
    year: 2016,
    duration: "1h 47min",
    rating: 7.6,
    category: "Animação",
    tags: ["Aventura", "Comédia", "Musical"],
    desc: "Moana, uma adolescente polinésia de 16 anos, embarca em uma viagem pelo Oceano Pacífico para salvar seu povo, encontrando o semideus Maui no caminho.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/8/8d/Moana_p%C3%B4ster.jpg",
    videoUrl: "https://www.youtube.com/embed/YpXp9q8WfV0?autoplay=1"
  },
  {
    id: 3,
    title: "Valente",
    year: 2012,
    duration: "1h 33min",
    rating: 7.1,
    category: "Animação",
    tags: ["Aventura", "Fantasia", "Família"],
    desc: "Determinada a trilhar seu próprio caminho na vida, a princesa Merida desafia um costume que traz o caos ao seu reino. Concedido um desejo, ela deve contar com sua bravura.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/b/b2/Brave_poster.jpg",
    videoUrl: "https://www.youtube.com/embed/TEHWDA_6_2M?autoplay=1"
  },
  {
    id: 4,
    title: "A Pequena Sereia",
    year: 1989,
    duration: "1h 23min",
    rating: 7.6,
    category: "Animação",
    tags: ["Fantasia", "Romance", "Musical"],
    desc: "Uma sereia princesa faz um pacto com uma bruxa do mar para se tornar humana e conquistar o amor de um príncipe.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/3/3f/The_Little_Mermaid_1989.jpg",
    videoUrl: "https://www.youtube.com/embed/Z8N-v3Vv4lA?autoplay=1"
  },
  {
    id: 5,
    title: "Zootopia: Essa Cidade é o Bicho",
    year: 2016,
    duration: "1h 48min",
    rating: 8.0,
    category: "Animação",
    tags: ["Aventura", "Comédia", "Crime"],
    desc: "Em uma cidade de animais antropomórficos, uma coelha policial e um raposo vigarista devem trabalhar juntos para descobrir uma conspiração.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/e/ea/Zootopia_Capa.png",
    videoUrl: "https://www.youtube.com/embed/jWM0ct-OLsM?autoplay=1"
  },
  {
    id: 6,
    title: "Encanto",
    year: 2021,
    duration: "1h 42min",
    rating: 7.2,
    category: "Animação",
    tags: ["Fantasia", "Musical", "Família"],
    desc: "Uma jovem colombiana pode ser a última esperança de sua família quando descobre que a magia que envolve o Encanto, um lugar sagrado onde vivem, está em perigo.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/a/a2/Encanto_poster.jpg",
    videoUrl: "https://www.youtube.com/embed/CaimKeZoxp8?autoplay=1"
  },
  {
    id: 7,
    title: "Raya e o Último Dragão",
    year: 2021,
    duration: "1h 47min",
    rating: 7.3,
    category: "Animação",
    tags: ["Aventura", "Ação", "Fantasia"],
    desc: "Em um mundo habitado por uma civilização antiga, uma guerreira chamada Raya está determinada a encontrar o último dragão.",
    thumb: "https://upload.wikimedia.org/wikipedia/pt/a/a4/Raya_and_the_Last_Dragon_poster.jpg",
    videoUrl: "https://www.youtube.com/embed/1VIZ89FEjYI?autoplay=1"
  }
];

// Seletores DOM
const moviesGrid = document.getElementById('moviesGrid');
const relatedGrid = document.getElementById('relatedGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const movieIframe = document.getElementById('movieIframe');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');

const btnMenu = document.getElementById('btnMenu');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');

const searchInput = document.getElementById('searchInput');
const chips = document.querySelectorAll('.chip');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderMovies(movies, moviesGrid);
  renderMovies(movies.slice().reverse(), relatedGrid);
  setupEventListeners();
});

// Funções de Renderização
function renderMovies(movieList, container) {
  container.innerHTML = '';
  
  if (movieList.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <p>Nenhum filme encontrado com esses critérios.</p>
      </div>
    `;
    return;
  }

  movieList.forEach((movie, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.onclick = () => openModal(movie.id);
    
    // Fallback para imagem local se a remota falhar
    const thumbSrc = movie.localThumb || movie.thumb;

    card.innerHTML = `
      <div class="card__thumb">
        <img src="${movie.thumb}" alt="${movie.title}" onerror="this.src='${movie.localThumb || ''}'">
        <div class="card__play-overlay">
          <div class="card__play-btn">
            <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>
          </div>
        </div>
        <span class="card__duration">${movie.duration}</span>
        <span class="card__badge">${movie.category}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${movie.title}</h3>
        <div class="card__meta">
          <span>${movie.year}</span>
          <span>&bull;</span>
          <div class="card__rating">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            ${movie.rating}
          </div>
        </div>
        <p class="card__desc">${movie.desc}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Controle do Modal
function openModal(id) {
  const movie = movies.find(m => m.id === id);
  if (!movie) return;

  movieIframe.src = movie.videoUrl;
  modalTitle.textContent = movie.title;
  modalDesc.textContent = movie.desc;
  
  modalMeta.innerHTML = `
    <span class="badge">${movie.category}</span>
    <span>${movie.year}</span>
    <span>&bull;</span>
    <span>${movie.duration}</span>
    <span>&bull;</span>
    <span class="rating">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      ${movie.rating}
    </span>
  `;

  modalTags.innerHTML = movie.tags.map(tag => `<span>${tag}</span>`).join('');

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Trava scroll
}

function closeModal() {
  modalOverlay.classList.remove('active');
  movieIframe.src = ''; // Para o vídeo
  document.body.style.overflow = '';
}

// Eventos
function setupEventListeners() {
  // Fechar modal no X ou fora dele
  modalClose.onclick = closeModal;
  modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) closeModal();
  };

  // Toggle Sidebar
  btnMenu.onclick = () => {
    sidebar.classList.toggle('sidebar--hidden');
    mainContent.classList.toggle('main--full');
    document.querySelector('.footer').classList.toggle('footer--full');
  };

  // Busca em tempo real
  searchInput.oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = movies.filter(m => 
      m.title.toLowerCase().includes(term) || 
      m.desc.toLowerCase().includes(term) ||
      m.tags.some(t => t.toLowerCase().includes(term))
    );
    renderMovies(filtered, moviesGrid);
    
    // Se estiver buscando, remove filtros ativos visualmente
    if (term) {
      chips.forEach(c => c.classList.remove('chip--active'));
      chips[0].classList.add('chip--active');
    }
  };

  // Filtros por Categoria (Chips)
  chips.forEach(chip => {
    chip.onclick = () => {
      chips.forEach(c => c.classList.remove('chip--active'));
      chip.classList.add('chip--active');
      
      const filter = chip.getAttribute('data-filter');
      if (filter === 'todos') {
        renderMovies(movies, moviesGrid);
      } else {
        const filtered = movies.filter(m => 
          m.category.toLowerCase() === filter || 
          m.tags.some(t => t.toLowerCase() === filter)
        );
        renderMovies(filtered, moviesGrid);
      }
      
      // Limpa busca ao filtrar
      searchInput.value = '';
    };
  });

  // Tecla ESC para fechar modal
  document.onkeydown = (e) => {
    if (e.key === 'Escape') closeModal();
  };
}
