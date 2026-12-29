

const showModalBtn = document.getElementById('showModalBtn');
const backDrop = document.getElementById('backDrop');
const movieModal = document.getElementById('movieModal');
const closeModal = document.querySelectorAll('.closeModal');




function ontoggleModal (){
    backDrop.classList.toggle('active');
    movieModal.classList.toggle('active');
}


closeModal.forEach(f => f.addEventListener('click', ontoggleModal));
showModalBtn.addEventListener('click', ontoggleModal);