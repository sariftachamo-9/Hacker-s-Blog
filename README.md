# Cyber Intel Blog

A client-side blog application mimicking the design of sariftachamo.com.np, and is connect inside the "Sariftachamo.com.np" with timely update too.

## Files

- `index.html` - Blog listing page with intel feed cards
- `post.html` - Blog post detail page
- `admin.html` - Admin interface for managing posts
- `style.css` - All styles (cyberpunk aesthetic)
- `blog.js` - Shared logic (localStorage CRUD, rendering, admin)

## Setup

1. Open `index.html` in a modern browser (Chrome, Firefox, Edge)
2. For localStorage to work properly, serve via local web server:
   - Python: `python -m http.server 8000` then visit `http://localhost:8000`
   - Node: `npx serve` then visit `http://localhost:3000`

## Admin Access

1. Click the ADMIN button in the bottom-right corner
2. Or visit `admin.html` directly


## Admin Features

- **Create**: Fill the form in NEW_POST tab
- **Edit**: Click EDIT on existing posts
- **Delete**: Click DELETE on existing posts (with confirmation)
- Posts support Markdown formatting
- Image URL field accepts direct image links

## Reset Demo Data

Clear localStorage in browser dev tools, or:
```javascript
localStorage.removeItem('blogPosts');
```

## Design Notes

- No phases 0-4 loading animation (removed entirely)
- Glassmorphism cards with neon green/cyan accents
- Responsive grid layout (1-3 columns)
- Subtle scanline overlay for cyberpunk feel
- All data persists in localStorage
