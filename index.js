const axios = require('axios');

// Task 10: Get all books – Using async callback function
const getAllBooks = (callback) => {
  axios.get('https://openlibrary.org/search.json?q=fiction')
    .then(response => {
      const books = response.data.docs.map(doc => ({
        title: doc.title,
        author: doc.author_name ? doc.author_name[0] : 'N/A',
        isbn: doc.isbn ? doc.isbn[0] : 'N/A'
      }));
      callback(null, books.slice(0, 5)); // Get the first 5 books to keep the output clean
    })
    .catch(error => {
      callback(error, null);
    });
};

// Task 11: Search by ISBN – Using Promises
const searchByISBN = (isbn) => {
  return new Promise((resolve, reject) => {
    axios.get(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&jscmd=data&format=json`)
      .then(response => {
        if (response.data && response.data[`ISBN:${isbn}`]) {
          resolve(response.data[`ISBN:${isbn}`]);
        } else {
          reject(new Error('Book not found with that ISBN.'));
        }
      })
      .catch(error => {
        reject(error);
      });
  });
};

// Task 12: Search by Author – Using Async/Await
const searchByAuthor = async (author) => {
  try {
    const response = await axios.get(`https://openlibrary.org/search.json?author=${author}`);
    const books = response.data.docs.map(doc => ({
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : 'N/A'
    }));
    return books;
  } catch (error) {
    throw new Error(`Error searching by author: ${error.message}`);
  }
};

// Task 13: Search by Title – Using Async/Await
const searchByTitle = async (title) => {
  try {
    const response = await axios.get(`https://openlibrary.org/search.json?title=${title}`);
    const books = response.data.docs.map(doc => ({
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : 'N/A'
    }));
    return books;
  } catch (error) {
    throw new Error(`Error searching by title: ${error.message}`);
  }
};

// --- Execution of the tasks ---

// Execute Task 10
console.log('Task 10: Get all books – Using async callback function');
getAllBooks((error, books) => {
  if (error) {
    console.error(error.message);
  } else {
    console.log(books);
  }
});

// Execute Task 11
console.log('\nTask 11: Search by ISBN – Using Promises');
searchByISBN('9780321765723')
  .then(book => {
    console.log(book.title, 'by', book.authors ? book.authors[0].name : 'N/A');
  })
  .catch(error => {
    console.error(error.message);
  });

// Execute Task 12
console.log('\nTask 12: Search by Author – Using Async/Await');
searchByAuthor('J.R.R. Tolkien')
  .then(books => {
    console.log(books.slice(0, 5)); // Get the first 5 books for a clean output
  })
  .catch(error => {
    console.error(error.message);
  });

// Execute Task 13
console.log('\nTask 13: Search by Title – Using Async/Await');
searchByTitle('The Lord of the Rings')
  .then(books => {
    console.log(books.slice(0, 5)); // Get the first 5 books for a clean output
  })
  .catch(error => {
    console.error(error.message);
  });