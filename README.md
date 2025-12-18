# 🎬 MovieDux

MovieDux is a modern **React-based movie application** that fetches movie data from an internal API and provides an interactive UI to explore, search, sort, and manage movies in a personal watchlist. The project is built using **Vite** for fast development and focuses on clean UI logic, state handling, and real-world frontend features.

---

## ✨ Features

* 🎥 **Movie Grid** – Displays a list of movies fetched from an internal API
* 🔍 **Search by Movie Name** – Instantly filter movies by title
* ❤️ **Add to Watchlist** – Save favorite movies for later
* ❌ **Remove from Watchlist** – Manage and update your watchlist easily
* 🎭 **Genre-based Filtering** – Sort movies based on selected genres
* ⭐ **Rating-based Sorting** – Sort movies by rating (ascending / descending)
* ⚡ **Fast Performance** – Powered by Vite for quick builds and hot reloads
* 🧭 **Client-side Routing** – Navigation handled using React Router

---

## 🛠️ Tech Stack

* **React (v19)** – UI development
* **React Router DOM** – Routing and navigation
* **Vite** – Build tool and development server
* **JavaScript (ES Modules)** – Modern JS syntax
* **ESLint** – Code quality and linting

---

## 📦 Dependencies

### Runtime Dependencies

```json
"dependencies": {
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.1"
}
```

### Development Dependencies

```json
"devDependencies": {
  "vite": "^7.1.2",
  "@vitejs/plugin-react": "^5.0.0",
  "eslint": "^9.33.0",
  "eslint-plugin-react-hooks": "^5.2.0",
  "eslint-plugin-react-refresh": "^0.4.20",
  "@eslint/js": "^9.33.0",
  "globals": "^16.3.0",
  "@types/react": "^19.1.10",
  "@types/react-dom": "^19.1.7"
}
```

---

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/moviedux.git
cd moviedux
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Development Server

```bash
npm run dev
```

The app will start at:

```
http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🧪 Linting

To check code quality using ESLint:

```bash
npm run lint
```

---

## 📁 Project Structure (Simplified)

```
moviedux/
│── src/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
│── public/images
│── package.json
│── vite.config.js
│── README.md
```

---

## 📌 Future Enhancements (Optional)

* 🔐 User authentication
* 💾 Persist watchlist using localStorage or backend
* 🎨 Improved UI with animations
* 📱 Responsive design for mobile devices

---

## 🙌 Acknowledgements

* React Documentation
* Vite Documentation
* Open Movie APIs

---

## 📄 License

This project is for **learning and demonstration purposes**.

---

💙 *Built with passion to strengthen React fundamentals and real-world frontend skills.*
