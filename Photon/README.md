# Photon - Image Gallery App

A sleek image gallery application powered by the Pexels API. Browse curated high-quality photos, search for specific images, and download them in original resolution.

## Preview

[Live Demo](https://photon-gallery-vilatech.vercel.app) | [GitHub](https://github.com/ayandaxjr/Web-Development-Training/tree/master/Photon)

## Features

- **Curated Photo Feed**: Beautiful photos selected by Pexels editors on homepage
- **Search Functionality**: Find photos by keyword with instant results
- **Infinite Scroll**: Load more photos with a single click
- **High-Resolution Downloads**: Access original quality images
- **Photographer Credits**: Every photo displays the photographer's name
- **Responsive Design**: Works seamlessly on all devices
- **Modern UI**: Clean, minimal interface with smooth hover effects

## Technologies Used

- HTML5
- CSS3 (CSS Grid, Custom Properties, Flexbox)
- Vanilla JavaScript (ES6+ Async/Await)
- Pexels API (RESTful API)
- Fetch API

## Technical Highlights

### Async/Await API Integration
```javascript
async function fetchApi(url) {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: API_KEY,
    },
  });
  return await response.json();
}
```

### Key Implementation Details
- **RESTful API Consumption**: Proper HTTP headers and error handling
- **CSS Grid Gallery**: Auto-fill layout with responsive breakpoints
- **Lazy Loading Images**: Native `loading="lazy"` for performance
- **Pagination**: Stateful page tracking for infinite scroll
- **Error Handling**: User-friendly error messages for API issues

## Setup Instructions

### 1. Get a Pexels API Key

1. Visit [Pexels API](https://www.pexels.com/api/)
2. Create a free account
3. Generate an API key

### 2. Configure the Application

Open `app.js` and add your API key:

```javascript
const API_KEY = "your-pexels-api-key-here";
```

### 3. Run the Application

Open `index.html` in a modern web browser.

## File Structure

```
Photon/
  index.html    # Main HTML with search form and gallery container
  style.css     # Modern styling with CSS variables and grid
  app.js        # API integration and DOM manipulation
  README.md     # Project documentation
```

## How to Use

1. **Browse Curated Photos**: Homepage displays editor-selected images
2. **Search**: Type a keyword and press Enter or click Search
3. **Load More**: Click "Load More" button to see additional photos
4. **Download**: Click the Download link on any photo for full resolution

## API Reference

This project uses the [Pexels API](https://www.pexels.com/api/documentation/):

- **Curated Photos**: `GET /v1/curated`
- **Search Photos**: `GET /v1/search?query={query}`

## Learning Outcomes

This project demonstrates proficiency in:
- Working with third-party REST APIs
- Asynchronous JavaScript (async/await, Fetch API)
- API authentication with headers
- Dynamic DOM manipulation
- CSS Grid for responsive layouts
- State management in vanilla JavaScript

## API Rate Limits

- Pexels free tier: 200 requests/hour
- Consider caching responses for production use

## Future Enhancements

- Image lightbox/modal view
- Save favorites to local storage
- Image color palette extraction
- Download format/size selection
- Masonry grid layout
- Search suggestions/autocomplete

---

Built as part of the 2023 Web Development Bootcamp by Dr. Angela Yu

VILATECH by Ayanda Jr Vilakazi
