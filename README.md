# React + Vite

# 🌐 Social Network (React + Vite)

An educational social network built with React: publish posts, like, repost, bookmark, comment, and attach images. The project was created to practice React, Context API, routing, and `localStorage`.

## ✨ Features

- 📝 **Create posts** — title, text, author (name from settings).
- 🖼 **Post images** — upload an image (up to 2 MB), preview it, and display it in the feed.
- ❤️ **Likes** — can be given only once; the state is saved.
- 🔁 **Reposts** — also only once, with persistence.
- ⭐ **Favorites** — add/remove a post from favorites.
- 🔍 **Search** — by title, text, and author.
- 🗂 **Filter** — “All posts” / “★ Favorites”.
- 💬 **Comments** — add and delete comments on each post (with author and date).
- 👤 **Profile** — avatar, username, description.
- ⚙️ **Settings** — change the name and upload an avatar (up to 1 MB).
- 🌗 **Dark / light theme** — toggle in the header.
- 🌤 **Weather** — search by city via the Open-Meteo API.
- 💱 **Currency rates** — current Central Bank of Russia rates (USD, EUR, GBP, CNY, BYN).
- 📄 **About** — project info and author.
- 💾 **Data persistence** — posts, comments, favorites, likes/reposts, theme, name, and avatar are stored in `localStorage`.

## 🛠 Tech Stack

- **React** (hooks: `useState`, `useEffect`, `useContext`, `useRef`)
- **React Router DOM** — routing
- **Vite** — bundler
- **CSS3** — custom styles, glassmorphism, gradients, responsive design
- **localStorage** — data persistence
- **Open-Meteo API** — weather
- **CBR API** (`cbr-xml-daily.ru`) — currency rates

## 📁 Project Structure
src/
├── assets/ # Logo, icons
├── components/
│ ├── Actions.jsx # Like, repost, favorite
│ ├── Header.jsx # Header with navigation and theme toggle
│ ├── Post.jsx # Post + comments
│ ├── ProfileCard.jsx # Profile card
│ ├── ProfileCard2.jsx # Legacy profile variant
│ └── Weather.jsx # Weather widget
├── context/
│ ├── PostsContext.jsx # Posts, comments, favorites
│ ├── ThemeContext.jsx # Theme (light/dark)
│ └── UserContext.jsx # Name and avatar
├── pages/
│ ├── About.jsx
│ ├── CurrencyPage.jsx
│ ├── Home.jsx
│ ├── Profile.jsx
│ ├── Settings.jsx
│ └── WeatherPage.jsx
├── App.jsx
├── App.css
├── index.css # All styles (design, themes, responsive)
└── main.jsx

text

## 🚀 Installation and Running

1. Clone the repository:
```bash
git clone https://github.com/your-username/social-network.git
cd social-network
Install dependencies:

bash
npm install
Start the dev server:

bash
npm run dev
Open the URL shown by Vite in your browser (usually http://localhost:5173).

🎨 Design
Dark purple gradient background and glassmorphism cards.

Neon accents: pink #ff2d95, orange #ff8a00, cyan #00e5ff.

Wide header with radial glows and a gradient logo.

Buttons with deep shadows and hover lift.

Light and dark theme support.

Responsive layout for mobile devices.

🧠 Implementation Notes
Contexts (PostsContext, ThemeContext, UserContext) — global state without Redux.

Like and repost only once — flags liked_${postId} and reposted_${postId} in localStorage; buttons become disabled.

Favorites — favorite field on a post, filter on the Home page.

Comments — comments array inside a post, add/delete, author taken from UserContext.

Images — read via FileReader as base64 and saved to localStorage.

Search — filtering by title, text, author.

👤 Author
Timurka IMBA
