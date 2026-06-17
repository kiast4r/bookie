# 🌴 bookie - Y2K Tropical Vibes 🌴

A fun, retro Y2K-themed website for discovering and managing your favorite books and films!

## Features ✨

- **📖 Book Recommendations** - Curated books with real reviews
- **🎬 Film Recommendations** - Classic Y2K teen films
- **💖 Watch Later List** - Save your favorites with local storage
- **⚡ Filter by Vibe** - Sort by genres and moods
- **🌟 Y2K Aesthetic** - Retro design with tropical colors and custom cursor
- **🎯 No Backend Required** - Pure frontend with localStorage

## Colors 🎨

- Cyber Cyan: `#0df0ff`
- Pastel Hibiscus Pink: `#ffe3f1`
- Hot Pink: `#ff007f`
- Neon Lime: `#bfff00`
- Deep Cyber Purple: `#1a0033`

## How to Run 🚀

### Local Development
```bash
python -m http.server 3000
```

Then visit `http://localhost:3000`

### Deploy to Render

1. Push to GitHub
2. Go to [render.com](https://render.com)
3. Create Static Site
4. Connect your repository
5. Build command: `npm run build` (or leave blank)
6. Publish directory: `public`

## File Structure 📁

```
bookie/
├── public/
│   ├── index.html      # Main page
│   ├── style.css       # Y2K styling
│   ├── app.js          # App logic
│   └── data.js         # Books & films data
├── package.json
└── README.md
```

## How to Use 🎯

1. Browse books and films
2. Click **+ Add to List** to save to Watch Later
3. Click **💖 My Watch Later** tab to see your list
4. Remove items anytime
5. All data is saved in browser storage!

## Customize 🎨

### Add More Books
Edit `public/data.js`:
```javascript
const newBook = {
    id: 'book-7',
    title: 'Your Title',
    author: 'Author Name',
    rating: '⭐⭐⭐⭐⭐ 5/5',
    genre: 'Fiction',
    review: 'Your review here',
    reviewer: '@your.handle'
};
books.push(newBook);
```

### Change Colors
Edit the `:root` variables in `public/style.css`

---

**Made with 💖 and tropical vibes** 🌺✨
