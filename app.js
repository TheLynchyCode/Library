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
