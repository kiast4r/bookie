const API_URL = 'http://localhost:5000/api';
let currentUser = null;
let token = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  renderBooks();
  renderFilms();
  setupTropicalCursor();
});

// Tropical Cursor
function setupTropicalCursor() {
  const cursor = document.querySelector('.tropical-cursor');
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 15 + 'px';
    cursor.style.top = e.clientY - 15 + 'px';
  });
}

// Section Navigation
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  // Show selected section
  const section = document.getElementById(sectionId);
  if (section) {
    section.classList.add('active');

    // Load watch later if needed
    if (sectionId === 'watchlater') {
      loadWatchLater();
    }
  }
}

// Authentication
function checkAuth() {
  const savedToken = localStorage.getItem('token');
  const savedUser = localStorage.getItem('user');

  if (savedToken && savedUser) {
    token = savedToken;
    currentUser = JSON.parse(savedUser);
    updateAuthUI();
  }
}

function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const logoutBtn = document.getElementById('logoutBtn');
  const watchLaterLink = document.getElementById('watchLaterLink');

  if (currentUser) {
    authButtons.style.display = 'none';
    logoutBtn.style.display = 'inline-block';
    watchLaterLink.style.display = 'inline-block';
  } else {
    authButtons.style.display = 'flex';
    logoutBtn.style.display = 'none';
    watchLaterLink.style.display = 'none';
  }
}

async function handleSignup(e) {
  e.preventDefault();
  const username = document.getElementById('signupUsername').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  try {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));
      updateAuthUI();
      alert('Signup successful! Welcome! 🌴');
      showSection('home');
      document.getElementById('signupForm').reset();
    } else {
      alert(data.message || 'Signup failed');
    }
  } catch (err) {
    console.error('Signup error:', err);
    alert('Error during signup');
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));
      updateAuthUI();
      alert('Login successful! Welcome back! 🌴');
      showSection('home');
      document.getElementById('loginForm').reset();
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('Error during login');
  }
}

function logout() {
  token = null;
  currentUser = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  updateAuthUI();
  alert('Logged out! See you next time! 👋');
  showSection('home');
}

// Render Books
function renderBooks() {
  const grid = document.getElementById('booksGrid');
  grid.innerHTML = books.map(book => `
    <div class="card">
      <div class="card-image">${book.emoji}</div>
      <div class="card-content">
        <h3>${book.title}</h3>
        <p style="color: #00d4ff; margin-bottom: 0.5rem; font-size: 0.9rem;">by ${book.author}</p>
        <div class="rating">${book.rating}</div>
        <div class="reviewer">- ${book.reviewer}</div>
        <div class="description">"${book.review}"</div>
        <div class="card-buttons">
          <button class="watch-btn" onclick="addToWatchLater('${book.id}', '${book.title.replace(/'/g, "\\'")}')">Add to Watch Later</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Films
function renderFilms() {
  const grid = document.getElementById('filmsGrid');
  grid.innerHTML = films.map(film => `
    <div class="card">
      <div class="card-image">${film.emoji}</div>
      <div class="card-content">
        <h3>${film.title}</h3>
        <p style="color: #00d4ff; margin-bottom: 0.5rem; font-size: 0.9rem;">${film.year}</p>
        <div class="rating">${film.rating}</div>
        <div class="description">${film.description}</div>
        <div class="card-buttons">
          <button class="watch-btn" onclick="addToWatchLater('${film.id}', '${film.title.replace(/'/g, "\\'")}')">Add to Watch Later</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Watch Later
async function addToWatchLater(id, title) {
  if (!currentUser) {
    alert('Please login to add items to your watch later list! 🔐');
    showSection('login');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/watchlater`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ id, title, type: id.includes('film') ? 'film' : 'book' })
    });

    const data = await res.json();

    if (res.ok) {
      alert(`Added "${title}" to your watch later list! 🌴`);
    } else {
      alert(data.message || 'Error adding to list');
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Error adding to watch later');
  }
}

async function loadWatchLater() {
  if (!currentUser) {
    showSection('login');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/watchlater`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const watchList = await res.json();
    const content = document.getElementById('watchLaterContent');

    if (watchList.length === 0) {
      content.innerHTML = `
        <div class="empty-state">
          <p>Your watch later list is empty! 🌴</p>
          <button class="explore-btn" onclick="showSection('books')">Explore Books</button>
          <button class="explore-btn" onclick="showSection('films')" style="margin-left: 0.5rem;">Explore Films</button>
        </div>
      `;
      return;
    }

    content.innerHTML = watchList.map(item => {
      const isBook = item.type === 'book';
      const data = isBook ? books.find(b => b.id === item.id) : films.find(f => f.id === item.id);
      
      return `
        <div class="card">
          <div class="card-image">${data?.emoji || '📺'}</div>
          <div class="card-content">
            <h3>${item.title}</h3>
            <p style="color: #00d4ff; margin-bottom: 0.5rem; font-size: 0.9rem;">${item.type.toUpperCase()}</p>
            <div class="card-buttons">
              <button class="remove-btn" onclick="removeFromWatchLater('${item.id}')">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  } catch (err) {
    console.error('Error:', err);
    alert('Error loading watch later list');
  }
}

async function removeFromWatchLater(id) {
  try {
    const res = await fetch(`${API_URL}/watchlater/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (res.ok) {
      loadWatchLater();
      alert('Removed from watch later list! 👋');
    } else {
      alert('Error removing from list');
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Error removing from watch later');
  }
}
