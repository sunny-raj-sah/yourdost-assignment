# User Directory Table (React)

## Overview

This React application fetches user data from the Reqres API and displays it in a searchable, sortable, filterable, and paginated table.

## Features

- Fetch and display user list from https://reqres.in/api/users
- Search by name or email
- Sort by first name or email
- Pagination supported via API pages
- Filter by email domain or first letter of the name
- Loading spinner during data fetch
- Mobile responsive design

## Setup & Run locally

1. Make sure you have Node.js installed.

2. Install dependencies:
   npm install

3. Start the app:
   npm start
   This will open the app at http://localhost:3000.

## Project Structure

frontend/
└── src/
└── App.js # Main React component with user table and features
└── package.json # Project dependencies and scripts
└── README.md # This file

## Notes

- The app uses plain React with hooks (`useState`, `useEffect`).
- You can enhance UI by adding Material UI, Tailwind, Bootstrap, or other CSS frameworks.
- Pagination buttons update the page query param in the API.
- Try deploying on Vercel or Netlify for a live demo.

---

 