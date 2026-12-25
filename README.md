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
- A Gmail App Password for contact-form email delivery
- MongoDB is optional; it is only used to save a copy of contact submissions

### Run the backend
```bash
cd server
copy .env.example .env
# Set GMAIL_APP_PASSWORD in server/.env before using the contact form
node index.js
# or for auto-reload:
npx nodemon index.js
```
Server starts at http://localhost:5000

Create a Gmail App Password from your Google Account's Security settings (2-Step Verification must be enabled). Put it in `GMAIL_APP_PASSWORD`; keep this value private and never put it in frontend code. `GMAIL_USER` is the sending account and `CONTACT_TO_EMAIL` is the inbox receiving submissions. Replies go to the sender's email address.

### Run the frontend
```bash
cd client
npm run dev
```
App opens at http://localhost:5173
For a deployed site, set `VITE_API_URL` to the backend URL and set `CLIENT_URL` on the backend to the frontend origin.

## Deployed to Vercel

- link = https://portfolio-gray-xi-dqkj25grj4.vercel.app/

## Customise
Edit `client/src/data/portfolioData.js` to update:
- Your name, bio, email, GitHub, LinkedIn
- Skills list
- Projects (title, description, tech, links)
- Education history

## Contact Form
Contact-form submissions are emailed to `CONTACT_TO_EMAIL` using Gmail SMTP. If MongoDB is configured, a copy is also saved in `portfolio.contacts`.
