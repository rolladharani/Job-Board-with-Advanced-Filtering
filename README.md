# Job Board with Advanced Filtering and Bookmarking

A modern multi-page **Job Board application** built with **React, TypeScript, Tailwind CSS, and Docker**.
The application allows users to browse jobs, apply advanced filters, bookmark jobs, and track saved jobs using local storage.

---

# Project Overview

This project simulates a real-world **job listing platform** where users can efficiently search and filter job opportunities.

It demonstrates modern frontend development practices including:

* Component-based architecture
* Advanced client-side filtering
* State management with React Hooks
* Local storage persistence
* Responsive UI design
* Docker containerization for deployment

---

# Tech Stack

Frontend

* React
* TypeScript
* Tailwind CSS
* React Router
* React Slider

Data Handling

* Local JSON Mock Data
* Custom Hooks

Deployment

* Docker
* Docker Compose
* Nginx

---

# Features

### Job Listings

* Displays **21+ jobs** loaded from mock JSON data
* Grid view and List view toggle

### Advanced Filtering

Users can filter jobs using:

* Job Type (Remote, Hybrid, Onsite)
* Skills Multi-Select Filter
* Salary Range Slider
* Search by Job Title
* Sorting by Salary

### Pagination

Client-side pagination for efficient navigation through job listings.

### Bookmark Jobs

* Users can bookmark jobs using a heart icon
* Saved jobs are stored in **localStorage**

### Application Tracker

A dedicated **Tracker Page** displays all bookmarked jobs.

### Clear Filters

A **Clear All Filters** button resets all filters instantly.

### Responsive Design

The application is fully responsive and works on:

* Desktop
* Tablet
* Mobile devices

---

# Project Screenshots

## Home Page

![Home](Screenshots/home-page.png)

---

## Grid and List View Toggle

![List View](Screenshots/list-view.png)

---

## Job Type Filtering

![Job Type Filter](Screenshots/job-type-filter.png)

---

## Skills Multi-Select Filter

![Skills Filter](Screenshots/skills-filter.png)

---

## Salary Range Slider

![Salary Slider](Screenshots/salary-slider.png)

---

## Search and Sorting

![Search and Sort](Screenshots/search-sort.png)

---

## Bookmark Job

![Bookmark Job](Screenshots/bookmark-job.png)

---

## Saved Jobs Tracker Page

![Tracker Page](Screenshots/tracker-page.png)

---

# Demo Video

Video file:https://drive.google.com/file/d/1UaWTG4DiP93dK29EFlN9oZNZ62wZl-cg/view?usp=sharing


---

# Folder Structure

```
job-board-with-advanced-filtering
│
├── src
│   ├── components
│   ├── hooks
│   ├── pages
│   ├── types
│   └── data
│
├── public
├── nginx
│   └── default.conf
│
├── Screenshots
│   ├── home-page.png
│   ├── list-view.png
│   ├── job-type-filter.png
│   ├── skills-filter.png
│   ├── salary-slider.png
│   ├── search-sort.png
│   ├── bookmark-job.png
│   ├── tracker-page.png
│  
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
└── README.md
```

---

# Running the Project

## Run with Docker (Recommended)

Build and start the application using Docker.

```bash
docker compose up --build
```

Then open the application in the browser:

```
http://localhost:3000
```

---

# Local Development

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

# Conclusion

This project implements a modern job board application with advanced filtering, searching, sorting, and bookmarking features. It demonstrates practical frontend development using React, TypeScript, and Tailwind CSS while handling client-side data efficiently. Docker containerization ensures the application can be easily built and run in a consistent environment. Overall, the project reflects real-world web application development practices and provides a strong foundation for building scalable job platforms.



