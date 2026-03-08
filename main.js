
const addBtn = document.getElementById("bookFormSubmit");


addBtn.addEventListener('click', function addBook() {
    let addTitle = document.getElementById("bookFormTitle").value;
    let addAuthor = document.getElementById("bookFormAuthor").value;
    let addYear = document.getElementById("bookFormYear").value;
    let addComplete = document.getElementById("bookFormIsComplete").value;

    let books
    let book = {"title" : addTitle, "author" : addAuthor, "year" : addYear, "complete": addComplete};
    localStorage.setItem("book", JSON.stringify(book));
    



});
