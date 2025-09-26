const myLibrary = [];

function Book(title, author) {
  this.title = title;
  this.author = author;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author) {
  let book = new Book(title, author);
  myLibrary.push(book);
}

// books
addBookToLibrary('Spiderman', 'Stan Lee');
addBookToLibrary('The Impossible Fortune', 'Richard Osman');
addBookToLibrary('The Secrets of Secrets', 'Dan Brown');
addBookToLibrary('Gravity Let Me Go', 'Trent Dalton');
addBookToLibrary('This is for Everyone', 'Tim Berners-Lee');

// function loops through myLibrary, creates elements, add content to those elements, and appends the elements to the existing HTML div container

function loopBooks() {
  for (book of myLibrary) {
    // book object
    let card = document.createElement('div');
    card.className = 'card';
    let cardHeader = document.createElement('h3');
    let cardAuthor = document.createElement('p');
    let cardId = document.createElement('p');
    cardId.className = 'id';
    cardHeader.textContent = book.title;
    cardAuthor.textContent = book.author;
    cardId.textContent = book.id;
    card.appendChild(cardHeader);
    card.appendChild(cardAuthor);
    card.appendChild(cardId);
    containerDiv.appendChild(card);
  }
}

loopBooks();
