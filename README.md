# Restaurant Website (React)

A restaurant website built with React 19 and Material UI. Visitors can browse the menu, add dishes to a cart, place orders, book a table and contact the restaurant. Admins get their own dashboard to manage the menu.

**Live demo:** https://shokri-restaurant.onrender.com

![Restaurant website home page](docs/restaurant-home.avif)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?logo=reactrouter&logoColor=white)

---

## Features

- **Landing page** with a hero image, an "Our story" section and the menu
- **Menu**: browse dishes as cards, each with its own page
- **Cart**: saved between visits, always uses the current menu prices
- **Table reservations** and **contact form**, both shown to the admin
- **Accounts**: register, log in, and see your own orders and reservations
- **Admin panel**: overview, menu management (changes appear on the site), orders, reservations, users and messages. Use "Try the admin panel (demo)" on the login page
- **Passwords** are stored as salted PBKDF2 hashes, never as text

> Data (users, cart, orders, reservations and messages) is stored in the browser's `localStorage`, so the project runs as a pure frontend app with no backend. This also means roles are checked in the browser only: it's a demo, not real access control.

## Pages

| Route | Page |
|---|---|
| `/` | Landing page |
| `/menu` | Menu list |
| `/menu/:id` | Dish details |
| `/cart` | Cart and checkout |
| `/reservations` | Table reservation |
| `/contact` | Contact us |
| `/register`, `/login` | Authentication |
| `/user/dashboard` | My orders and reservations |
| `/admin/dashboard` | Admin panel |

## Tech stack

React 19 · Vite · Material UI · React Router 7 · React Context · React Hot Toast

## Project structure

```
resturant/src/
├── Component/   # Navbar, Hero, About, Menu, Auth, Admin, User, Footer ...
├── Pages/       # LandingPage, Cart, Contact, Reservations, Admin
├── Context/     # User, menu and cart state
├── data/        # Default menu
├── utils/       # Storage and password helpers
├── Theme/       # MUI theme
└── assets/      # Images
```

## Getting started

```bash
git clone https://github.com/Shokri2/React26-resturant-project.git
cd React26-resturant-project/resturant
npm install
npm run dev
```

Then open `http://localhost:5173`.

Run the tests with `npm test`.

## Author

**Shokri Samara**, Full Stack Developer
[GitHub](https://github.com/Shokri2) · [LinkedIn](https://www.linkedin.com/in/shokri-samara)
