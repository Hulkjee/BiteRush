# BiteRush

**From Kitchen to Your Doorstep**

BiteRush is a full-stack food ordering website where customers can browse meals, add items to their cart, place orders, and edit or cancel their existing orders. I wanted to build something similar to the food ordering websites we use in our daily lives.

## Live Website

https://biterush-o3f6.onrender.com

## Features

- Customer signup, login, and logout
- Five different food categories
- Popular meals and full menu
- Shopping cart with quantity controls
- Place, view, edit, and cancel orders
- Discover new meals using TheMealDB API
- Responsive design
- PostgreSQL database

## Technologies Used

- **Frontend:** React, JavaScript, CSS, React Router
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (Neon)
- **Authentication:** bcryptjs and Express Session
- **External API:** TheMealDB
- **Deployment:** Render

## API Routes

| Method | Route | Description |
|---|---|---|
| GET | /api/orders | View orders |
| POST | /api/orders | Place an order |
| PUT | /api/orders/:id | Edit an order |
| DELETE | /api/orders/:id | Cancel an order |
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Check login session |
| GET | /api/meals/random | Discover a random meal |

## Database

I used three main tables in PostgreSQL:

- **users:** Stores customer information and hashed passwords.
- **orders:** Stores customer orders, total prices, and order status.
- **order_items:** Stores meals, quantities, and prices for each order.

Each user can have multiple orders, and each order can contain multiple meals.

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Hulkjee/BiteRush.git
cd BiteRush
```

### 2. Set up the backend

```bash
cd server
npm install
```

Created a `.env` file inside the server folder:

```env
DATABASE_URL=your_database_url
SESSION_SECRET=your_session_secret
PORT=5001
```

Set up a PostgreSQL database with the users, orders, and order_items tables before starting the server.

```bash
npm run dev
```

### 3. Set up the frontend


```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## External API

I used TheMealDB API for the Discover New Meals section. Every time a customer clicks the Discover Another Meal button, the backend fetches a random meal and displays its image, name, category, and cuisine.

## Project Reflection

### Design Choices

I chose React because it made it easier to break the website into smaller components and reuse them on different pages. I used Express for the backend and separated the routes, controllers, and models to keep everything organized.

I chose PostgreSQL because I wanted customer information and orders to remain saved even after closing the website. Having separate tables also made it easier to manage orders with multiple items.

### Challenges

One of the challenges I faced was getting the database connection to work. I had an issue with my connection URL and had to check my environment variables to figure out what was wrong.

I also ran into problems during deployment because my frontend was still using localhost URLs. After fixing those, I encountered a session secret error on Render. I solved it by adding the missing environment variables and redeploying the application.

### Learning Outcomes

Before this project, I had experience working with different parts of web development, but this project helped me understand how everything works together. I learned more about API requests, database relationships, authentication, debugging, and deploying a full-stack website.

Seeing an order appear in the database after placing it on my website was one of the most satisfying parts of the project.

### Future Work

If I had more time, I would like to add online payments, real-time order tracking, customer reviews, and an admin dashboard to manage meals and orders.