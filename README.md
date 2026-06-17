# Y2K Tropical Vibes 🌴🌴✨

A vibrant Y2K tropical-themed website for book and film recommendations with user authentication and a personalized watch later list.

## Features

✨ **Y2K Tropical Aesthetics**
- Neon pink (#ff69b4), cyan (#00d4ff), and electric yellow (#ffff00) color scheme
- Tropical cursor with glow effects
- Glassmorphic UI design with backdrop filters
- Smooth animations and transitions

📚 **Book Recommendations**
- Curated list of Y2K-themed books
- Real user reviews and ratings
- Author information and descriptions
- One-click addition to watch later list

🎬 **Film Recommendations**
- Classic Y2K teen films including:
  - 10 Things I Hate About You
  - She's the Man
  - Mean Girls
  - Clueless
  - The Princess Diaries
  - And more!
- Film year and detailed descriptions
- Star ratings

🔐 **User Authentication**
- Sign up with username, email, and password
- Secure login with JWT tokens
- Password hashing with bcryptjs
- Persistent login with localStorage

📋 **Watch Later List**
- Save books and films to your personal list
- Only accessible to logged-in users
- Add/remove items easily
- Persistent storage

## Tech Stack

**Frontend:**
- HTML5
- CSS3 (Custom properties, Grid, Flexbox, Animations)
- Vanilla JavaScript
- Local Storage API

**Backend:**
- Node.js
- Express.js
- JWT (JSON Web Tokens)
- bcryptjs
- JSON file database

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup

1. Clone the repository
```bash
git clone https://github.com/kiast4r/bookie.git
cd bookie
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env
```

4. Update `.env` with your settings
```
PORT=5000
JWT_SECRET=your_super_secret_key_here
DB_PATH=./data/db.json
```

5. Start the server
```bash
npm start
```

The app will be available at `http://localhost:5000`

## Project Structure

```
bookie/
├── public/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Tropical Y2K styling
│   ├── script.js           # Client-side logic
│   └── data.js             # Books and films data
├── data/
│   └── db.json             # User data storage
├── server.js               # Express server
├── package.json            # Dependencies
└── README.md               # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login to account

### Watch Later
- `GET /api/watchlater` - Get user's watch later list (requires auth)
- `POST /api/watchlater` - Add item to watch later (requires auth)
- `DELETE /api/watchlater/:id` - Remove item from watch later (requires auth)

## Usage

1. **Explore Content**: Browse books and films without logging in
2. **Create Account**: Click "Sign Up" to create a new account
3. **Add to Watch Later**: After logging in, click "Add to Watch Later" on any item
4. **View Your List**: Click "Watch Later" in the navigation bar
5. **Manage List**: Remove items from your watch later list anytime

## Customization

### Add More Books/Films
Edit `public/data.js` to add new items:

```javascript
const newBook = {
  id: 'book-7',
  title: 'Your Book Title',
  author: 'Author Name',
  rating: '★★★★★',
  reviewer: 'Name, Age - City',
  review: 'Your review text here',
  description: 'Short description',
  emoji: '📚'
};
```

### Change Colors
Update CSS variables in `public/styles.css`:

```css
:root {
  --primary: #ff69b4;    /* Neon pink */
  --secondary: #00d4ff;  /* Cyan */
  --tertiary: #ffff00;   /* Electric yellow */
  --dark: #1a0033;       /* Dark purple */
  --light: #fffacd;      /* Cream */
  --accent: #ff1493;     /* Hot pink */
}
```

## Features to Add (Future)

- [ ] Database migration to MongoDB/PostgreSQL
- [ ] User profile pages
- [ ] Social sharing features
- [ ] Rating system for user reviews
- [ ] Search and filter functionality
- [ ] Recommendation algorithm
- [ ] Dark/Light mode toggle
- [ ] Mobile app version

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes

## Author

Created with 💖 and tropical vibes by kiast4r

---

**Let's keep the Y2K tropical aesthetic alive!** 🌴🌴✨
