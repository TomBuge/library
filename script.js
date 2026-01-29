let myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

Book.prototype.changeReadStatus = function () {
  this.read = !this.read;
  displayBooks();
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function displayBooks() {
  const container = document.querySelector(".main");

  container.innerHTML = "";

  for (const item of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("div");
    title.classList.add("title");
    title.textContent = item.title;
    card.appendChild(title);

    const author = document.createElement("div");
    author.classList.add("author");
    author.textContent = item.author;
    card.appendChild(author);

    const pages = document.createElement("div");
    pages.classList.add("pages");
    if (item.pages) pages.textContent = `Pages: ${item.pages}`;
    card.appendChild(pages);

    const read = document.createElement("button");
    read.classList.add("read");
    if (item.read) read.textContent = "Read";
    else read.textContent = "Not Read";

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("deleteButton");
    deleteButton.textContent = "Delete";

    const buttonSection = document.createElement("div");
    buttonSection.classList.add("buttonSection");
    buttonSection.appendChild(read);
    buttonSection.appendChild(deleteButton);
    card.appendChild(buttonSection);

    card.dataset.number = item.id;

    if (item.read) {
      read.classList.add("read-card");
    } else {
      read.classList.add("unread-card");
    }

    document.querySelector(".main").appendChild(card);
  }
}

const addBookButton = document.getElementById("addBook");
const dialog = document.querySelector("dialog");
addBookButton.addEventListener("click", () => {
  dialog.showModal();
});

const cancelButton = document.getElementById("cancelButton");
cancelButton.addEventListener("click", () => {
  dialog.close();
});

const authorInput = document.getElementById("author");
const titleInput = document.getElementById("title");
const form = document.querySelector(".book-form");

authorInput.addEventListener("input", () => {
  if (authorInput.validity.valueMissing) {
    authorInput.setCustomValidity("You can't leave this blank!")
  } else if (authorInput.validity.tooShort) {
    authorInput.setCustomValidity("Come on, you need at least 5 letters!");
    authorInput.reportValidity();
  } else {
    authorInput.setCustomValidity("");
  }
  authorInput.reportValidity();
});

titleInput.addEventListener("input", () => {
  if (titleInput.validity.valueMissing) {
    titleInput.setCustomValidity("You cannae leave this blank!")
  } else if (titleInput.validity.tooShort) {
    titleInput.setCustomValidity("Title needs at least 4 letters!");
  } else {
    titleInput.setCustomValidity("");
  }

  titleInput.reportValidity();
});

form.addEventListener("submit", function (event) {
  const titleValue = document.getElementById("title").value;
  const authorValue = document.getElementById("author").value;
  const pageValue = document.getElementById("pages").value;
  const readStatus = document.querySelector('input[name="read"]:checked').value;
  console.log(readStatus);
  const readValue = readStatus === "true";

  addBookToLibrary(titleValue, authorValue, pageValue, readValue);
  displayBooks();
  dialog.close();
});

const container = document.querySelector(".main");
container.addEventListener("click", function (e) {
  if (e.target.classList.contains("deleteButton")) {
    const parentCard = e.target.closest(".card");
    const idToRemove = parentCard.dataset.number;
    myLibrary = myLibrary.filter((book) => book.id !== idToRemove);
    displayBooks();
  }

  if (e.target.classList.contains("read")) {
    const parentCard = e.target.closest(".card");
    const id = parentCard.dataset.number;
    const book = myLibrary.find((b) => b.id === id);
    book.changeReadStatus();
  }
});

const themeButton = document.getElementById("theme-toggle");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeButton.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M480-360q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T280-480q0-83 58.5-141.5T480-680q83 0 141.5 58.5T680-480q0 83-58.5 141.5T480-280ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Zm326-268Z"/></svg>';
  } else {
    themeButton.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z"/></svg>';
  }
});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("Ulysses", "James Joyce", 900, false);
addBookToLibrary(
  "The Sovereign Individual",
  "James Dale Davidson and Lord William Rees-Mogg",
  445,
  true,
);

displayBooks();
