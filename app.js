const showModalBtn = document.getElementById("showModalBtn");
const backDrop = document.getElementById("backDrop");
const movieModal = document.getElementById("movieModal");
const closeModal = document.querySelectorAll(".closeModal");
const Moviecontainer = document.getElementById("MovieContainer");

const MovieForm = document.getElementById("MovieForm");
const MoviNameCtrl = document.getElementById("MovieName");
const MovieImgCtrl = document.getElementById("MovieImage");
const MoviDescriptionCtrl = document.getElementById("MovieDescription");
const MovieRatingCtrl = document.getElementById("MovieRating");

const AddBtn = document.getElementById("AddBtn");
const UpdateBtn = document.getElementById("UpdateBtn");
const FormHeading = document.getElementById("FormHeading");

let MoviesArray = [];

if (localStorage.getItem("MoviesArray")) {
  MoviesArray = JSON.parse(localStorage.getItem("MoviesArray")) || [];
}

function ontoggleModal() {
  backDrop.classList.toggle("active");
  movieModal.classList.toggle("active");
  MovieForm.reset();
  FormHeading.innerText = "Add Movie";
  AddBtn.classList.remove("d-none");
  UpdateBtn.classList.add("d-none");
}

function DeleteMovie(btn) {
  let DeleteID = btn.closest(".col-md-3").id;

  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#c11119",
    cancelButtonColor: "#212529",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let DeleteOBJ = MoviesArray.findIndex((f) => f.MovieID == DeleteID);
      MoviesArray.splice(DeleteOBJ, 1);
      localStorage.setItem("MoviesArray", JSON.stringify(MoviesArray));
      let ui = document.getElementById(DeleteID);
      ui.remove();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
        timer: 2000
      });
    }
  });
}

function UpdateMovie() {
  let UpdatedId = localStorage.getItem("editId");
  let UpdatedOBJ = {
    MovieID: UpdatedId,
    MovieName: MoviNameCtrl.value,
    MovieImg: MovieImgCtrl.value,
    MovieDescription: MoviDescriptionCtrl.value,
    MovieRating: MovieRatingCtrl.value,
  };

  let index = MoviesArray.findIndex((i) => i.MovieID == UpdatedId);
  MoviesArray[index] = UpdatedOBJ;
  localStorage.setItem("MoviesArray", JSON.stringify(MoviesArray));
  RenderCards(MoviesArray);
  ontoggleModal();
  swal.fire({
    title: `Movie Updated Successfully !!`,
    icon : 'success',
    timer: 2000 
    });
}

function EditMovie(btn) {
  ontoggleModal();

  let EditID = btn.closest(".col-md-3").id;
  localStorage.setItem("editId", EditID);
  let EditOBJ = MoviesArray.find((card) => card.MovieID == EditID);
  MoviNameCtrl.value = EditOBJ.MovieName;
  MovieImgCtrl.value = EditOBJ.MovieImg;
  MoviDescriptionCtrl.value = EditOBJ.MovieDescription;
  MovieRatingCtrl.value = EditOBJ.MovieRating;

  AddBtn.classList.add("d-none");
  UpdateBtn.classList.remove("d-none");
  FormHeading.innerText = "Update Movie";
}

function setRatingClass(rating) {
  if (rating > 4) {
    return `badge-success`;
  } else if (rating >= 3 && rating <= 4) {
    return `badge-warning`;
  } else {
    return `badge-danger`;
  }
}

function RenderCards(arr) {
  let result = ``;
  arr.forEach((movie) => {
    result += ` <div class="col-md-3" id="${movie.MovieID}">
                <div class="card movieCard">
                    <div class="card-header">
                       <div class="row">
                        <div class="col-10">
                            <h5>
                              ${movie.MovieName}
                            </h5>
                        </div>
                        <div class="col-2 text-right pr-0">
                            <small class="badge ${setRatingClass(movie.MovieRating)} MovieRating">${movie.MovieRating}</small>
                        </div>
                       </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img 
                            src="${movie.MovieImg}"
                            alt="${movie.MovieName}"
                            title="${movie.MovieName}">
                            <figcaption>
                                <h6>
                                    ${movie.MovieName}
                                </h6>
                                <p>
                                   ${movie.MovieDescription}
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick="EditMovie(this)">Edit</button>
                        <button class="btn btn-sm nfx-pri-btn" onclick="DeleteMovie(this)">Remove</button>
                    </div>
                </div>
            </div>`;
  });
  Moviecontainer.innerHTML = result;
}

RenderCards(MoviesArray);

function addCard(ele) {
  ele.preventDefault();
  let cardsObj = {
    MovieID: crypto.randomUUID(),
    MovieName: MoviNameCtrl.value,
    MovieImg: MovieImgCtrl.value,
    MovieDescription: MoviDescriptionCtrl.value,
    MovieRating: MovieRatingCtrl.value,
  };

  MoviesArray.unshift(cardsObj);
  localStorage.setItem("MoviesArray", JSON.stringify(MoviesArray));
  MovieForm.reset();

  let card = document.createElement("div");
  card.className = `col-md-3`;
  card.id = cardsObj.MovieID;
  card.innerHTML = `<div class="card movieCard">
                    <div class="card-header">
                       <div class="row">
                        <div class="col-10">
                            <h5>
                              ${cardsObj.MovieName}
                            </h5>
                        </div>
                        <div class="col-2 text-right pr-0">
                            <small class="badge ${setRatingClass(cardsObj.MovieRating)} MovieRating">${cardsObj.MovieRating}</small>
                        </div>
                       </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img 
                            src="${cardsObj.MovieImg}"
                            alt="${cardsObj.MovieName}"
                            title="${cardsObj.MovieName}">
                            <figcaption>
                                <h6>
                                    ${cardsObj.MovieName}
                                </h6>
                                <p>
                                   ${cardsObj.MovieDescription}
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm nfx-sec-btn" onclick="EditMovie(this)">Edit</button>
                        <button class="btn btn-sm nfx-pri-btn" onclick="DeleteMovie(this)">Remove</button>
                    </div>
                </div>`;
  Moviecontainer.prepend(card);
  ontoggleModal();
  swal.fire({
    title : `New Movie Added Successfully !!!`,
    icon : 'success',
    timer : 2000
  });
}

closeModal.forEach((f) => f.addEventListener("click", ontoggleModal));
showModalBtn.addEventListener("click", ontoggleModal);
MovieForm.addEventListener("submit", addCard);
UpdateBtn.addEventListener("click", UpdateMovie);
