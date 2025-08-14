# Roommate Finder Website

## Live Site
[Live Demo Link](https://auth-intrigation-roomate.web.app/)

---

## Project Overview
This is a **Roommate Finder Website** designed to help individuals find compatible roommates based on location, budget, lifestyle preferences, and interests. Users can create profiles, add roommate listings, browse listings, and connect with potential roommates. The platform supports authentication, CRUD operations, and a responsive design for mobile, tablet, and desktop devices.

---

## Features

- **User Authentication:** Email/password and Google sign-in with validation and toast notifications.
- **Add Roommate Listing:** Authenticated users can create roommate listings with details like location, rent, lifestyle preferences, and availability.
- **Browse Listings:** View all roommate posts with pagination and detailed view.
- **My Listings:** Users can see, update, or delete their own listings.
- **Details Page:** Detailed roommate post view with a "Like" feature that reveals contact information.
- **Responsive Design:** Fully responsive for mobile, tablet, and desktop.
- **Private/Protected Routes:** Only authenticated users can access certain pages.
- **Dark/Light Mode Toggle:** Users can switch themes.
- **Animations:** Implemented using Lottie React and React Simple Typewriter.
- **Error Handling & Notifications:** Toast and Sweet Alert for all user actions.
- **404 Page & Loading Spinner:** Enhanced user experience during navigation and data fetch.

---

## Technologies Used

- Frontend: React.js, React Router, Tailwind CSS, DaisyUI
- Backend: Node.js, Express.js
- Database: MongoDB (Atlas)
- Authentication: Firebase Authentication (Email/Password & Google)
- Deployment: Netlify (Client), Vercel (Server)
- Other Libraries: Lottie React,Framer Motion, toastify,SweetAlart2,react-icon,react-helmet, React Tooltip

---

## Environment Variables

Store the following sensitive data in a `.env` file in both client and server projects:

