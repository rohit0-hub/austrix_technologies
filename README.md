# Austrix Innovations Website

Official frontend website for **Austrix Innovations** — [austrixinnovations.com](https://www.austrixinnovations.com/).

## Overview

Austrix Innovations operates two core divisions:
- **IT Division** (`austrixinnovations.com`) — Custom web applications, mobile apps, field sales automation CRMs, UI/UX design, and cloud solutions.
- **BFSI Division** ([austrixbfsiacademy.in](https://austrixbfsiacademy.in/)) — Our specialized BFSI training venture with institutional and channel partners including Manipal, ITM, NIIT, and Adda247.

## Tech Stack

- **React 19** + **Vite 7**
- **React Router DOM**
- **Lucide React**
- **CSS Variables** (clean responsive layout)

## Project Structure

```
src/
├── assets/images/        # Brand logos
├── components/           # Page & layout components
├── data/companyData.js   # Clients, testimonials & divisions data
├── App.jsx               # Route configuration
├── index.css             # Design system & responsive styles
└── main.jsx              # App entry point
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Environment Variables

Create a `.env` file with:

```env
VITE_API_BASE_URL=<your-backend-api-url>
```

## License

© Austrix Innovations. All Rights Reserved.
