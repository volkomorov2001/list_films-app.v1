const inputNode = document.querySelector('.js-input-film');
const buttonAddNode = document.querySelector('.js-add-button');
const filmList = document.querySelector('.js-films__list');
const itemsPerPage = 10;
const paginationContainer = document.querySelector('.pagination-container')

let currentPage = 1;
let addedFilms = [];

buttonAddNode.addEventListener('click', function () {
    addFilm();
})

function addFilm() {
    filmName = inputNode.value.trim();
    if (filmName === '') {

        alert('Нужно ввести фильм');
        return;
    }

    if (addedFilms.includes(filmName.toLowerCase())) {
        alert('Этот фильм уже добавлен!');
        return;
    }

    addedFilms.push(filmName.toLowerCase());

    const li = document.createElement('li');
    li.innerHTML = filmName;
    filmList.appendChild(li);

    const span = document.createElement('span');
    span.innerHTML = '';
    li.appendChild(span);

    inputNode.value = '';
    saveData();
    createPaginationButtons();
    showPage(currentPage);

}

filmList.addEventListener('click', function (e) {

    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
        createPaginationButtons();
        showPage(currentPage);

    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
        createPaginationButtons();
        showPage(currentPage);
    }
})

function saveData() {
    localStorage.setItem('data', filmList.innerHTML);
}

function showData() {
    filmList.innerHTML = localStorage.getItem('data');
}

showData();
createPaginationButtons();
showPage(currentPage);


function showPage(page) {
    currentPage = page;

    const films = Array.from(filmList.querySelectorAll('li'));

    films.forEach(film => film.style.display = 'none');

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    for (let i = startIndex; i < endIndex && i < films.length; i++) {
        films[i].style.display = 'block';
    }

    updateActiveButton();
}

function createPaginationButtons() {
    const films = Array.from(filmList.querySelectorAll('li'));
    const totalPages = Math.ceil(films.length / itemsPerPage);

    paginationContainer.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.className = 'pagination-button';
        button.textContent = i;
        button.addEventListener('click', () => showPage(i));

        if (i === currentPage) {
            button.classList.add('active');
        }

        paginationContainer.appendChild(button);
    }
}

function updateActiveButton() {
    const buttons = paginationContainer.querySelectorAll('.pagination-button');
    buttons.forEach(button => button.classList.remove('active'));

    const targetButton = document.querySelector(`.pagination-button:nth-child(${currentPage})`);
    if (targetButton) {
        targetButton.classList.add('active')
    }
}

