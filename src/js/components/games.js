// Games Component
class GamesComponent {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // View all buttons
        document.getElementById('viewAllPopular')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.viewAllGames('popular');
        });

        document.getElementById('viewAllRecommended')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.viewAllGames('recommended');
        });

        // Hero section buttons
        document.getElementById('createBtn')?.addEventListener('click', () => {
            this.startCreating();
        });

        document.getElementById('exploreBtn')?.addEventListener('click', () => {
            this.exploreGames();
        });
    }

    viewAllGames(type) {
        // In a real app, this would navigate to a full games list page
        alert(`Visualizando todos os jogos ${type === 'popular' ? 'populares' : 'recomendados'}`);
        
        // Scroll to games section
        const section = document.getElementById(type === 'popular' ? 'popularGames' : 'recommendedGames');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    startCreating() {
        alert('Iniciando criação de jogo...\n\nEm uma implementação real, isso abriria o Roblox Studio ou uma página de criação.');
    }

    exploreGames() {
        alert('Explorando todos os jogos...\n\nEm uma implementação real, isso navegaria para a página de descoberta.');
        
        // Scroll to games section
        document.getElementById('popularGames')?.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize games component
document.addEventListener('DOMContentLoaded', () => {
    new GamesComponent();
});