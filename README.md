# 📝 NoteKeeper – Full Stack Note Taking Application

NoteKeeper is a modern, scalable, and user-friendly full-stack note-taking application designed to deliver a smooth and responsive writing experience. Users can create, edit, and delete notes instantly using a frontend-first (optimistic UI) approach, with optional backend syncing for persistence. This project emphasizes clean architecture, real-world React patterns, and excellent UX—ideal for learning, portfolios, and production-ready foundations.

---

## 🚀 Key Features

### ✨ Core Functionality
- Create new notes with title and content
- Edit notes inline with instant feedback
- Delete notes immediately
- Clean, card-based notes layout

### ⚡ Performance & UX
- Instant UI updates via React Context API
- Optimistic UI (no waiting on backend)
- Smooth navigation using React Router
- Fully responsive design
- Dark-mode-friendly styling

### 🧠 Architecture Highlights
- Global state management with Context API
- Clear separation of concerns (components, pages, context)
- Backend-independent frontend (works even if API is down)
- Clean, readable, maintainable codebase

---

## 🛠 Tech Stack

### 🎨 Frontend
- React (Vite)
- React Router DOM
- Context API (global state management)
- Tailwind CSS
- JavaScript (ES6+)

### 🌐 Backend (Optional / API-Ready)
- Node.js
- Express.js
- MongoDB
- Mongoose

> The backend is optional. The app works fully using frontend-first state updates.

---

## 📂 Project Structure

frontend/
 ┣ src/
 ┃ ┣ components/
 ┃ ┃ ┣ Navbar.jsx        # Navigation bar
 ┃ ┃ ┣ Footer.jsx        # Footer component
 ┃ ┃ ┣ Notecard.jsx      # Note card (edit/delete)
 ┃ ┃ ┗ Noteform.jsx      # Create note form
 ┃ ┣ context/
 ┃ ┃ ┗ NoteContext.jsx   # Global notes state & actions
 ┃ ┣ pages/
 ┃ ┃ ┣ Home.jsx          # Notes listing page
 ┃ ┃ ┗ Createnote.jsx    # Create note page
 ┃ ┣ App.jsx             # Routes & layout
 ┃ ┣ main.jsx            # App entry point
 ┃ ┗ index.css           # Global styles
 ┣ tailwind.config.js
 ┣ vite.config.js
 ┗ package.json

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
git clone https://github.com/your-username/notekeeper.git  
cd notekeeper

### 2️⃣ Install Frontend Dependencies
cd frontend  
npm install

### 3️⃣ Run the Application
npm run dev

The app will be available at:  
http://localhost:5173

---

## 🔄 Backend Setup (Optional)

The backend is required only for persistent storage.

### API Endpoints
POST   /api/v1/noteapp/create-note  
GET    /api/v1/noteapp/get-notes  
PUT    /api/v1/noteapp/update-note/:id  
DELETE /api/v1/noteapp/delete-note/:id  

### Backend URL Configuration
frontend/src/api/url.js

---

## 🧠 How the App Works

- Notes are stored in React Context (global state)
- UI updates instantly on create, edit, and delete
- Backend requests run asynchronously in the background
- The app remains responsive even if the backend is slow or unavailable
- This mirrors real-world apps like Notion or Google Keep

---

## 📸 Screenshots (Optional)

- Create Note Page
- Home Page with Notes Grid
- Edit & Delete Actions

(Add screenshots here to enhance the README)

---

## 🌟 Future Enhancements

- User authentication (Login / Signup)
- LocalStorage fallback for offline use
- Delete confirmation modal
- Toast notifications for actions
- Search and filter notes
- Improved mobile optimizations

---

## 🤝 Contributing

Contributions are welcome!

- Fork the repository
- Create a new branch
- Make your changes
- Submit a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙌 Author

Developed by [Priyam]

If you found this project useful or interesting, please consider giving it a ⭐ on GitHub!
