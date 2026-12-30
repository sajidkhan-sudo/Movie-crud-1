const showModalBtn = document.getElementById("showModalBtn");
const backDrop = document.getElementById("backDrop");
const movieModal = document.getElementById("movieModal");
const closeModal = document.querySelectorAll(".closeModal");
const Moviecontainer = document.getElementById("MovieContainer");

let MoviesArray = [];

if (localStorage.getItem("MoviesArray")) {
  MoviesArray = JSON.parse(localStorage.getItem("MoviesArray")) || [];
}

function ontoggleModal() {
  backDrop.classList.toggle("active");
  movieModal.classList.toggle("active");
}

function RenderCards(cards) {
  let result = ``;
  cards.forEach((movie) => {
    result += ` <div class="col-md-3 mb-4-" id="${movie.MovieID}">
                <div class="card movieCard">
                    <div class="card-header">
                       <div class="row">
                        <div class="col-10">
                            <h5>
                              ${movie.MovieName}
                            </h5>
                        </div>
                        <div class="col-2 text-right pr-0">
                            <small class="badge badge-success MovieRating">${movie.MovieRating}</small>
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

RenderCards(MoviesArray)


closeModal.forEach((f) => f.addEventListener("click", ontoggleModal));
showModalBtn.addEventListener("click", ontoggleModal);
