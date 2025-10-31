// Main Application Controller
class RobloxApp {
    constructor() {
        this.gamesData = [];
        this.categories = [];
        this.currentCategory = 'all';
        this.init();
    }

    async init() {
        // Load data
        await this.loadGamesData();
        await this.loadCategories();
        
        // Initialize components
        this.initHeader();
        this.initGames();
        this.initCategories();
        this.initSearch();
        this.initAuth();
        
        // Start animations
        this.initAnimations();
        
        console.log('Roblox App initialized successfully');
    }

    async loadGamesData() {
        try {
            // In a real app, this would be an API call
            this.gamesData = [
                {
                    id: 1,
                    title: "Adventure Islands",
                    creator: "AdventureStudio",
                    players: 12400,
                    rating: 94,
                    category: "adventure",
                    image: "adventure-islands.jpg"
                },
                {
                    id: 2,
                    title: "Racing Extreme",
                    creator: "SpeedMasters",
                    players: 8700,
                    rating: 89,
                    category: "racing",
                    image: "racing-extreme.jpg"
                },
                {
                    id: 3,
                    title: "Mystery Mansion",
                    creator: "PuzzleCraft",
                    players: 15200,
                    rating: 96,
                    category: "puzzle",
                    image: "mystery-mansion.jpg"
                },
                {
                    id: 4,
                    title: "Fashion Show",
                    creator: "StyleCreators",
                    players: 6900,
                    rating: 87,
                    category: "roleplay",
                    image: "fashion-show.jpg"
                },
                {
                    id: 5,
                    title: "Sky High",
                    creator: "CloudGames",
                    players: 10100,
                    rating: 92,
                    category: "adventure",
                    image: "sky-high.jpg"
                },
                {
                    id: 6,
                    title: "Pirate Wars",
                    creator: "SeaAdventures",
                    players: 7500,
                    rating: 88,
                    category: "action",
                    image: "pirate-wars.jpg"
                },
                {
                    id: 7,
                    title: "Zoo Tycoon",
                    creator: "AnimalWorld",
                    players: 9300,
                    rating: 91,
                    category: "simulation",
                    image: "zoo-tycoon.jpg"
                },
                {
                    id: 8,
                    title: "Space Explorers",
                    creator: "GalaxyStudios",
                    players: 11800,
                    rating: 95,
                    category: "adventure",
                    image: "space-explorers.jpg"
                }
            ];
        } catch (error) {
            console.error('Error loading games data:', error);
        }
    }

    async loadCategories() {
        this.categories = [
            { id: 'all', name: 'Todos' },
            { id: 'adventure', name: 'Aventura' },
            { id: 'racing', name: 'Corrida' },
            { id: 'roleplay', name: 'Roleplay' },
            { id: 'simulation', name: 'Simulação' },
            { id: 'strategy', name: 'Estratégia' },
            { id: 'sports', name: 'Esportes' },
            { id: 'shooter', name: 'Tiro' },
            { id: 'puzzle', name: 'Quebra-cabeça' },
            { id: 'horror', name: 'Terror' }
        ];
    }

    initHeader() {
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('mainHeader');
            if (window.scrollY > 50) {
                header.style.padding = '0.7rem 2rem';
                header.style.background = 'rgba(18, 18, 18, 0.95)';
            } else {
                header.style.padding = '1rem 2rem';
                header.style.background = 'rgba(26, 26, 46, 0.9)';
            }
        });

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link.dataset.section);
            });
        });
    }

    initGames() {
        this.renderPopularGames();
        this.renderRecommendedGames();
        
        // Game card interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.game-card')) {
                const gameCard = e.target.closest('.game-card');
                const gameId = gameCard.dataset.gameId;
                this.openGame(gameId);
            }
        });
    }

    initCategories() {
        this.renderCategories();
        
        // Category selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('category')) {
                e.preventDefault();
                const categoryId = e.target.dataset.category;
                this.filterGamesByCategory(categoryId);
            }
        });
    }

    initSearch() {
        // Search functionality will be handled by search.js component
    }

    initAuth() {
        // Auth functionality will be handled by auth.js component
    }

    initAnimations() {
        // Initialize animations from animations.js
        initScrollAnimations();
        initFloatingAnimations();
    }

    handleNavigation(section) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Scroll to section
        if (section === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const targetSection = document.getElementById(section + 'Section') || 
                                document.getElementById(section + 'Games');
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    renderPopularGames() {
        const grid = document.getElementById('popularGamesGrid');
        const popularGames = this.gamesData.slice(0, 4); // Get first 4 games
        
        grid.innerHTML = popularGames.map(game => this.createGameCard(game)).join('');
    }

    renderRecommendedGames() {
        const grid = document.getElementById('recommendedGamesGrid');
        const recommendedGames = this.gamesData.slice(4, 8); // Get next 4 games
        
        grid.innerHTML = recommendedGames.map(game => this.createGameCard(game)).join('');
    }

    renderCategories() {
        const container = document.getElementById('categoriesList');
        container.innerHTML = this.categories.map(category => `
            <a href="#" class="category ${category.id === 'all' ? 'active' : ''}" 
               data-category="${category.id}">${category.name}</a>
        `).join('');
    }

    createGameCard(game) {
        return `
            <div class="game-card" data-game-id="${game.id}">
                <div class="game-image" style="background: linear-gradient(45deg, var(--primary), var(--accent));">
                    <!-- In real app, would use game.image -->
                </div>
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <p class="game-creator">por ${game.creator}</p>
                    <div class="game-stats">
                        <span><i class="fas fa-users"></i> ${this.formatNumber(game.players)}</span>
                        <span class="game-rating"><i class="fas fa-heart"></i> ${game.rating}%</span>
                    </div>
                </div>
            </div>
        `;
    }

    filterGamesByCategory(categoryId) {
        this.currentCategory = categoryId;
        
        // Update active category
        document.querySelectorAll('.category').forEach(cat => {
            cat.classList.remove('active');
        });
        document.querySelector(`[data-category="${categoryId}"]`).classList.add('active');

        // Filter and re-render games
        const filteredGames = categoryId === 'all' 
            ? this.gamesData 
            : this.gamesData.filter(game => game.category === categoryId);
        
        // Update both game sections with filtered results
        this.renderFilteredGames(filteredGames);
    }

    renderFilteredGames(games) {
        const popularGrid = document.getElementById('popularGamesGrid');
        const recommendedGrid = document.getElementById('recommendedGamesGrid');
        
        const half = Math.ceil(games.length / 2);
        const popularGames = games.slice(0, half);
        const recommendedGames = games.slice(half);
        
        popularGrid.innerHTML = popularGames.map(game => this.createGameCard(game)).join('');
        recommendedGrid.innerHTML = recommendedGames.map(game => this.createGameCard(game)).join('');
    }

    openGame(gameId) {
        const game = this.gamesData.find(g => g.id == gameId);
        if (game) {
            // In a real app, this would navigate to the game page
            alert(`Abrindo jogo: ${game.title}\n\nEm uma implementação real, isso navegaria para a página do jogo.`);
            console.log('Opening game:', game);
        }
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.roboxApp = new RobloxApp();
});