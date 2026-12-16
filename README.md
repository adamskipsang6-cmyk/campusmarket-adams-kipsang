Full Name: Adams Kipsang
Admission Number: CIT-227-095/2024
Live Site: https://campusmarket-adamskipsang.netlify.app

# CampusMarket

CampusMarket is a university-focused e-commerce web application developed as a semester project for Software Engineering. It allows students to browse, search, filter, view and order useful campus products.

## Features

- Dynamic product catalog loaded from an external `products.json` file.
- Asynchronous product loading using JavaScript `fetch()` and `async/await`.
- HTTP response validation and JSON parsing.
- Loading indicator while products are being fetched.
- Error handling with a clear error message when product loading fails.
- Retry functionality to reload products after a failed request.
- Live product search and category filtering.
- Dynamic product gallery.
- Product ordering and running total calculations.
- Form validation with specific error messages.
- Animated order confirmation feedback.
- Responsive and mobile-friendly design.
- Accessible images with descriptive alternative text.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Fetch API

## Project Structure

- `index.html` – Main application structure.
- `styles.css` – Application styling and responsive layout.
- `script.js` – Application functionality, product fetching, filtering, gallery and checkout logic.
- `products.json` – External product data used to populate the catalog.

## Running the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using the Live Server extension.
4. Browse the product catalog and test the search, filters, gallery and checkout features.

**Note:** Run the project through a local web server such as Live Server so that the Fetch API can load `products.json` correctly.
