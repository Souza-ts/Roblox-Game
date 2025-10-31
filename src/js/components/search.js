// Search Component
class SearchComponent {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.searchResults = document.getElementById('searchResults');
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Search input events
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        this.searchInput.addEventListener('focus', () => {
            this.searchResults.classList.add('active');
        });

        document.addEventListener('click', (e) => {
            if (!this.searchInput.contains(e.target) && !this.searchResults.contains(e.target)) {
                this.searchResults.classList.remove('active');
            }
        });
    }

    handleSearch(query) {
        if (query.length < 2) {
            this.clearResults();
            return;
        }

        const results = this.searchGames(query);
        this.displayResults(results);
    }

    searchGames(query) {
        const app = window.roboxApp;
        if (!app || !app.gamesData) return [];

        return app.gamesData.filter(game => 
            game.title.toLowerCase().includes(query.toLowerCase()) ||
            game.creator.toLowerCase().includes(query.toLowerCase()) ||
            game.category.toLowerCase().includes(query.toLowerCase())
        );
    }

    displayResults(results) {
        if (results.length === 0) {
            this.searchResults.innerHTML = '<div class="search-result-item">Nenhum jogo encontrado</div>';
            return;
        }

        this.searchResults.innerHTML = results.slice(0, 5).map(game => `
            <div class="search-result-item" data-game-id="${game.id}">
                <strong>${game.title}</strong>
                <div style="font-size: 0.8rem; color: var(--gray);">
                    por ${game.creator} • ${this.formatPlayers(game.players)} jogadores
                </div>
            </div>
        `).join('');

        // Add click handlers to result items
        this.searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const gameId = item.dataset.gameId;
                if (gameId) {
                    window.roboxApp.openGame(gameId);
                    this.searchResults.classList.remove('active');
                    this.searchInput.value = '';
                }
            });
        });
    }

    clearResults() {
        this.searchResults.innerHTML = '';
    }

    formatPlayers(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num;
    }
}

// Initialize search component
document.addEventListener('DOMContentLoaded', () => {
    new SearchComponent();
});