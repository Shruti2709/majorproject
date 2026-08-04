
# 🏡 Wanderlust

Wanderlust is a full-stack travel listing platform inspired by Airbnb where users can explore unique stays, create their own listings, upload images, and share reviews with other travelers.

The project is built using **Node.js, Express.js, MongoDB, EJS, and Passport.js**, with Cloudinary handling image storage and MongoDB Atlas used as the database.

---

# Features

- User authentication (Sign Up, Login & Logout)
- Create, edit and delete property listings
- Upload listing images using Cloudinary
- Search listings by destination or category
- Browse properties by categories like Mountains, Camping, Pools, Boats, Castles, Farms, Trending, Rooms and more
- Leave ratings and reviews on listings
- Flash messages for user feedback
- Secure authentication using Passport.js
- Session management with MongoDB
- Responsive UI built with Bootstrap and EJS

---

# Tech Stack

**Frontend**
- EJS
- HTML
- CSS
- Bootstrap
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Authentication**
- Passport.js
- Passport Local
- Express Session

**Image Storage**
- Cloudinary
- Multer

---

# Project Structure

```
majorproject
│── controllers
│── models
│── routes
│── views
│── public
│── init
│── utils
│── app.js
│── middleware.js
│── cloudConfig.js
│── schema.js
│── package.json
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/Shruti2709/Wanderlust.git
```

Move into the project

```bash
cd majorproject
```

Install dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file and add:

```env
ATLASDB_URL=
SECRET=
CLOUD_NAME=
CLOUD_API_KEY=
CLOUD_API_SECRET=
PORT=8080
```

---

# Run the Project

Seed the database (optional)

```bash
npm run data:init
```

Start the application

```bash
npm run dev
```

or

```bash
npm start
```

Open

```
http://localhost:8080
```

---

# Main Routes

| Route | Description |
|--------|-------------|
| `/listings` | View all listings |
| `/listings/new` | Create a listing |
| `/listings/:id` | View listing details |
| `/signup` | Register |
| `/login` | Login |
| `/logout` | Logout |

---

# Future Improvements

- Wishlist functionality
- Google Maps integration
- Online booking system
- Payment gateway
- Pagination
- Better search and filters

---

# License

This project is licensed under the MIT License.
````
