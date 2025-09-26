const axios = require('axios');

// Replace this URL with your course-provided book API URL
const API_URL = 'https://example.com/api/books'; 

async function getAllBooks() {
    try {
        const response = await axios.get(API_URL);
        console.log("Book List:", response.data);
    } catch (error) {
        console.error("Error fetching books:", error.message);
    }
}

// Call the function
getAllBooks();
