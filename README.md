# Ausat Technologies Website

Professional website for Ausat Technologies - A Nagpur-based software startup providing complete software solutions.

## Features

- 🎨 Modern, premium dark theme design
- ⚡ Built with React + Vite for blazing fast performance
- 🎭 Smooth animations using Framer Motion
- 📱 Fully responsive (mobile, tablet, desktop)
- 📧 Contact form with email integration
- 💼 Careers page
- 🛠️ Tech stack showcase

## Tech Stack

### Frontend
- React.js
- Vite
- Framer Motion (animations)
- Lucide React (icons)
- Vanilla CSS

### Backend
- Node.js
- Express
- Nodemailer (email sending)
- CORS

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd /Users/apple/Desktop/ausattechnologies
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

### Running the Application

You need to run both frontend and backend servers:

#### Terminal 1 - Frontend (React)
```bash
npm run dev
```
The frontend will run on `http://localhost:5173` or `http://localhost:5174`

#### Terminal 2 - Backend (Node.js)
```bash
cd server
npm start
```
The backend will run on `http://localhost:5000`

## Email Configuration

The contact form sends emails to: **info@ausattechnologies.com**

Email credentials are stored in `server/.env`:
- Email: ausattechnologies@gmail.com
- Password: Ayush@2681998

**Note:** For Gmail, you may need to enable "Less secure app access" or use an App Password.

## Contact Information

- **Address:** Plot 88, Post Kamptee Road, Nagpur 440014
- **Phone:** +91 9970070314
- **Email:** info@ausattechnologies.com
- **HR Email:** hr@ausattechnologies.com

## Services

- Web Development (React.js, Vite)
- Mobile Development (React Native)
- UI/UX Design (Figma)
- Video Editing
- Complete Software Solutions

## Project Structure

```
ausattechnologies/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── TechStack.jsx
│   │   ├── Careers.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server/
│   ├── index.js
│   ├── .env
│   └── package.json
├── package.json
└── README.md
```

## License

© 2026 Ausat Technologies. All Rights Reserved.
