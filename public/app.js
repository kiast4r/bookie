// DOM Elements
const navTabs = document.querySelectorAll('.nav-tabs button');
const pageContents = document.querySelectorAll('.page-content');
const filterBtns = document.querySelectorAll('.filter-btn');
const booksPage = document.getElementById('page-books');
const filmsPage = document.getElementById('page-films');
const watchlistPage = document.getElementById('page-watchlist');

// Local Storage Key
const WATCHLIST_KEY = 'y2k_watchlist';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBooks();
    renderFilms();
    setupNavigation();
    setupFilters();
});

// Navigation
function setupNavigation() {
    navTabs.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Remove active from all tabs and pages
            document.querySelectorAll('.nav-tabs li').forEach(li => li.classList.remove('active-tab'));
            pageContents.forEach(page => page.classList.remove('active-page'));
            
            // Add active to clicked tab
            btn.parentElement.classList.add('active-tab');
            pageContents[index].classList.add('active-page');
            
            // Update filter container visibility
            const filterContainer = document.querySelector('.filter-container');
            if (index === 2) {
                filterContainer.style.display = 'none';
                loadWatchlist();
            } else {
                filterContainer.style.display = 'flex';
            }
        });
    });
}

// Filters
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active-filter'));
            e.target.classList.add('active-filter');
            
            const genre = e.target.dataset.genre;
            filterByGenre(genre);
        });
    });
}

function filterByGenre(genre) {
    const activeTab = document.querySelector('.active-tab');
    const isBooks = activeTab.id === 'tab-books';
    
    const cards = isBooks 
        ? booksPage.querySelectorAll('.item-card')
        : filmsPage.querySelectorAll('.item-card');
    
    cards.forEach(card => {
        if (genre === 'all' || card.dataset.genre === genre) {
            card.classList.remove('hidden-card');
        } else {
            card.classList.add('hidden-card');
        }
    });
}

// Render Books
function renderBooks() {
    booksPage.innerHTML = '';
    books.forEach(book => {
        const bookCard = createBookCard(book);
        booksPage.appendChild(bookCard);
    });
}

// Render Films
function renderFilms() {
    filmsPage.innerHTML = '';
    films.forEach(film => {
        const filmCard = createFilmCard(film);
        filmsPage.appendChild(filmCard);
    });
}

// Create Book Card
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.genre = book.genre;
    card.innerHTML = `
        <div class="card-header">
            <div class="card-title-group">
                <div class="item-title">${book.title}</div>
                <div class="item-sub">by ${book.author}</div>
            </div>
            <div class="rating-badge">${book.rating}</div>
        </div>
        <div class="body-text">"${book.review}"</div>
        <div class="meta-footer">
            <span>Reviewed by: ${book.reviewer}</span>
            <span class="tag">${book.genre}</span>
        </div>
        <div class="card-actions">
            <button class="btn btn-add" onclick="addToWatchlist('${book.id}', '${book.title}', 'book')">+ Add to List</button>
        </div>
    `;
    return card;
}

// Create Film Card
function createFilmCard(film) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.genre = film.genre;
    card.innerHTML = `
        <div class="card-header">
            <div class="card-title-group">
                <div class="item-title">${film.title}</div>
                <div class="item-sub">Directed by ${film.director}</div>
            </div>
            <div class="rating-badge">${film.rating}</div>
        </div>
        <div class="body-text">${film.description}</div>
        <div class="meta-footer">
            <span>Year: ${film.year}</span>
            <span class="tag">${film.genre}</span>
        </div>
        <div class="card-actions">
            <button class="btn btn-add" onclick="addToWatchlist('${film.id}', '${film.title}', 'film')">+ Add to List</button>
        </div>
    `;
    return card;
}

// Watchlist Functions
function addToWatchlist(id, title, type) {
    const watchlist = getWatchlist();
    
    // Check if already in list
    if (watchlist.some(item => item.id === id)) {
        alert('Already in your watch later list! 💖');
        return;
    }
    
    watchlist.push({ id, title, type });
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    alert(`Added "${title}" to your watch later list! 🌴`);
}

function getWatchlist() {
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
}

function removeFromWatchlist(id) {
    const watchlist = getWatchlist();
    const newList = watchlist.filter(item => item.id !== id);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newList));
    loadWatchlist();
}

function loadWatchlist() {
    const watchlist = getWatchlist();
    watchlistPage.innerHTML = '';
    
    if (watchlist.length === 0) {
        watchlistPage.innerHTML = `
            <div class="empty-state">
                <h2>Your Watch Later List is Empty 👀</h2>
                <p>Start adding books and films to your list to keep track of everything you want to read and watch!</p>
                <div class="empty-state-buttons">
                    <button class="btn-large" onclick="switchTab(0)">Explore Books</button>
                    <button class="btn-large" onclick="switchTab(1)">Explore Films</button>
                </div>
            </div>
        `;
        return;
    }
    
    watchlist.forEach(item => {
        const source = item.type === 'book' ? books : films;
        const data = source.find(d => d.id === item.id);
        
        if (data) {
            const card = document.createElement('div');
            card.className = 'item-card';
            
            if (item.type === 'book') {
                card.innerHTML = `
                    <div class="card-header">
                        <div class="card-title-group">
                            <div class="item-title">${item.title}</div>
                            <div class="item-sub">by ${data.author}</div>
                        </div>
                        <div class="rating-badge">${data.rating}</div>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-remove" onclick="removeFromWatchlist('${item.id}')">✕ Remove</button>
                    </div>
                `;
            } else {
                card.innerHTML = `
                    <div class="card-header">
                        <div class="card-title-group">
                            <div class="item-title">${item.title}</div>
                            <div class="item-sub">Directed by ${data.director}</div>
                        </div>
                        <div class="rating-badge">${data.rating}</div>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-remove" onclick="removeFromWatchlist('${item.id}')">✕ Remove</button>
                    </div>
                `;
            }
            watchlistPage.appendChild(card);
        }
    });
}

function switchTab(index) {
    navTabs[index].click();
}
