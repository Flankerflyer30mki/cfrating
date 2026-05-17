# Codeforces Rating Comparator

A lightweight analytics dashboard that compares Codeforces users by visualizing their rating progressions on a common graph using the Codeforces API and Chart.js.

---

## Features

- Compare multiple Codeforces users
- Interactive rating comparison graph
- Dynamic graph rendering using Chart.js
- Current rating, peak rating, and contest statistics
- Remove users dynamically
- Error handling for invalid handles
- Responsive dark-themed UI
- Real-time API integration

---

## Tech Stack

- HTML
- CSS
- JavaScript
- Chart.js
- Codeforces API

---

## How It Works

1. Enter a Codeforces handle
2. The app fetches rating history using the Codeforces API
3. Rating data is processed and plotted dynamically
4. Multiple users can be compared on the same graph

---

## APIs Used

### User Rating API

https://codeforces.com/api/user.rating?handle=HANDLE

Used to fetch:
- contest history
- rating progression
- contest count

---

## Project Structure

project/
│
├── index.html
├── style.css
└── script.js

---

## Key Concepts Used

- Asynchronous JavaScript (`fetch`, `async/await`)
- API integration
- Dynamic DOM manipulation
- Data visualization
- Array/object transformations
- Chart rendering
- State synchronization

---

## Challenges Faced

- Merging multiple users’ rating histories into a unified graph structure
- Dynamically updating datasets without reloading the page
- Handling invalid or duplicate users
- Keeping graph rendering responsive for multiple datasets

---

## Future Improvements

- Contest-wise filtering
- Zoom and pan support
- Export graph as image
- Rating gain/loss analytics
- LocalStorage persistence
- User search history
- Animated transitions

---

## Screenshots

Add screenshots here after deployment.

---

## Run Locally

Simply open:

index.html

in your browser.

No build tools or installations required.

---

## Author

Built as a frontend project using JavaScript and public competitive programming APIs.
