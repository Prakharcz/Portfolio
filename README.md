# Prakhar Porwal – Portfolio

A full-stack MERN portfolio website with dark/light theme toggle and yellow accent.

## Stack
- **Frontend**: React (Vite) · Framer Motion · Lucide Icons
- **Backend**: Node.js · Express
- **Database**: MongoDB

## Project Structure
```
portfolio/
├── client/        # React frontend (Vite)
└── server/        # Express backend
```

## Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally on port 27017 (or update `MONGO_URI` in `server/.env`)

### Run the backend
```bash
cd server
node index.js
# or for auto-reload:
npx nodemon index.js
```
Server starts at http://localhost:5000

### Run the frontend
```bash
cd client
npm run dev
```
App opens at http://localhost:5173

## Customise
Edit `client/src/data/portfolioData.js` to update:
- Your name, bio, email, GitHub, LinkedIn
- Skills list
- Projects (title, description, tech, links)
- Education history

## Contact Form
Messages submitted via the contact form are saved to MongoDB.  
Collection: `portfolio.contacts`
