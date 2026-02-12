const cl = console.log;

const showModalBtn = document.getElementById("showModalBtn");
const movieModal = document.getElementById("movieModal");
const backdrop = document.getElementById("backdrop");
const closebtn = [...document.querySelectorAll(".closebtn")];
const movieContainer = document.getElementById("movieContainer");

const movieForm = document.getElementById("movieForm");
const movieNamecontrol = document.getElementById("movieName");
const movieImgcontrol = document.getElementById("movieImg");
const movieDescriptioncontrol = document.getElementById("movieDescription");
const movieRatingcontrol = document.getElementById("movieRating");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");

const snackBar = (msg, icon) => {
  Swal.fire({
    title: msg,
    icon: icon,
    timer: 3000,
    showConfirmButton: false
  });
};

function generateUniqueId() {
  return "id-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

let movieArr = [
  {
    movieName: "Inception",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg",
    movieDescription:
      "A thief who steals corporate secrets through dream-sharing technology.",
    movieRating: 4.8,
    movieId: generateUniqueId(),
  },
  {
    movieName: "The Shawshank Redemption",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    movieDescription: "Two imprisoned men bond over a number of years.",
    movieRating: 4.9,
    movieId: generateUniqueId(),
  },
  {
    movieName: "The Godfather",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg",
    movieDescription:
      "The aging patriarch of an organized crime dynasty transfers control to his son.",
    movieRating: 4.9,
    movieId: generateUniqueId(),
  },
  {
    movieName: "The Dark Knight",
    movieImg: "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg",
    movieDescription: "Batman faces the Joker in Gotham City.",
    movieRating: 4.7,
    movieId: generateUniqueId(),
  },
  {
    movieName: "Pulp Fiction",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/8/82/Pulp_Fiction_cover.jpg",
    movieDescription:
      "The lives of two mob hitmen, a boxer, and others intertwine.",
    movieRating: 4.6,
    movieId: generateUniqueId(),
  },
  {
    movieName: "Forrest Gump",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
    movieDescription:
      "The life journey of a simple man with extraordinary moments.",
    movieRating: 4.8,
    movieId: generateUniqueId(),
  },
  {
    movieName: "Interstellar",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    movieDescription: "A team travels through a wormhole in space.",
    movieRating: 4.5,
    movieId: generateUniqueId(),
  },
  {
    movieName: "Gladiator",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/8/8d/Gladiator_ver1.jpg",
    movieDescription: "A former Roman General sets out to exact vengeance.",
    movieRating: 4.7,
    movieId: generateUniqueId(),
  },
  {
    movieName: "Jurassic Park",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/e/ef/Jurassic_Park_poster.jpg",
    movieDescription: "Dinosaurs are brought back to life in a theme park.",
    movieRating: 4.5,
    movieId: generateUniqueId(),
  },
  {
    movieName: "The Matrix",
    movieImg:
      "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg",
    movieDescription: "A hacker discovers reality is a simulation.",
    movieRating: 4.6,
    movieId: generateUniqueId(),
  },
];

console.log(movieArr);

if (localStorage.getItem("movieArr")) {
  movieArr = JSON.parse(localStorage.getItem("movieArr"));
}
cl(movieArr);

const setBadges = (rating) => {
  if (rating > 4) {
    return `badge-success`;
  } else if (rating > 3 && rating <= 4) {
    return `badge-warning`;
  } else {
    return `badge-danger`;
  }
};

function onToggle() {
  movieModal.classList.toggle("active");
  backdrop.classList.toggle("active");

  movieForm.reset();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

const onremove = (ele) => {
  Swal.fire({
    title: "Are you Sure ?",
    text: "You wanted to remove this movie!!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#212529",
    cancelButtonColor: "#e50914",
    confirmButtonText: "yes, remove it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let removeId = ele.closest(".card").id;
      cl(removeId);

      let getIndex = movieArr.findIndex((m) => m.movieId === removeId);
      cl(getIndex);

      movieArr.splice(getIndex, 1);

      localStorage.setItem("movieArr", JSON.stringify(movieArr));

      ele.closest(".col-md-3").remove();

snackBar("The movie is removed successfully!!", "success");

    }
  });
};

const onEdit = (ele) => {
  let editId = ele.closest(".card").id;
  cl(editId);

  localStorage.setItem("editID", editId);

  let editObj = movieArr.find((m) => m.movieId === editId);
  cl(editObj);

    onToggle();

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  movieNamecontrol.value = editObj.movieName;
  movieImgcontrol.value = editObj.movieImg;
  movieDescriptioncontrol.value = editObj.movieDescription;
  movieRatingcontrol.value = editObj.movieRating;

};
const createMovieCard = (arr) => {
  let result = "";
  arr.forEach((movies) => {
    result += `
         <div class="col-md-3 col-sm-6 mb-4">
                <div class="card moviecard text-white" id ="${movies.movieId}">
                    <div class="card-header">
                      <div class="row">
                        <div class="col-10">
                              <h2 class="m-0 text-capitalize">${movies.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0"><span class="badge ${setBadges(movies.movieRating)}">${movies.movieRating}</span></h3>
                        </div>
                      </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${movies.movieImg}" alt="${movies.movieName}" title="${movies.movieName}">
                            <figcaption>
                                <h5 class="m-0 text-capitalize">${movies.movieName}</h5>
                                <p>${movies.movieDescription}</p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <button class="btn btn-sm nfx-sec-btn" type="submit" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-sm nfx-pri-btn" type="button" onclick="onremove(this)">Remove</button>
                    </div>
                </div>
            </div>
        `;
    movieContainer.innerHTML = result;
  });
};
createMovieCard(movieArr);

const onMovieAdd = (ele) => {
  ele.preventDefault();
  let movieObj = {
    movieName: movieNamecontrol.value,
    movieImg: movieImgcontrol.value,
    movieDescription: movieDescriptioncontrol.value,
    movieRating: movieRatingcontrol.value,
    movieId: generateUniqueId(),
  };
  cl(movieObj);
  movieArr.unshift(movieObj);

  localStorage.setItem("movieArr", JSON.stringify(movieArr));
  ele.target.reset();
  let col3 = document.createElement("div");
  col3.className = "col-md-3 col-sm-6 mb-4";
  col3.innerHTML = `<div class="card moviecard text-white" id="${movieObj.movieId}">
                    <div class="card-header">
                      <div class="row">
                        <div class="col-10">
                              <h2 class="m-0 text-capitalize">${movieObj.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0"><span class="badge ${setBadges(movieObj.movieRating)}">${movieObj.movieRating}</span></h3>
                        </div>
                      </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${movieObj.movieImg}" alt="${movieObj.movieName}" title="${movieObj.movieName}">
                            <figcaption>
                                <h5 class="m-0 text-capitalize">${movieObj.movieName}</h5>
                                <p>${movieObj.movieDescription}</p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <button class="btn btn-sm nfx-sec-btn" type="submit" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-sm nfx-pri-btn" type="button" onclick="onremove(this)">Remove</button>
                    </div>
                </div>`;
  movieContainer.prepend(col3);
  onToggle();

  snackBar(
    `The new movie ${movieObj.movieName} is added successfully!!`,
    "success",
  );
};

const onUpdate = () => {
  let updateId = localStorage.getItem("editID");
  localStorage.removeItem("editID");

  let updatedObj = {
    movieName: movieNamecontrol.value,
    movieImg: movieImgcontrol.value,
    movieDescription: movieDescriptioncontrol.value,
    movieRating: movieRatingcontrol.value,
    movieId: updateId,
  };
  cl(updatedObj);

  onToggle();

  let getIndex = movieArr.findIndex((m) => m.movieId === updateId);
  movieArr[getIndex] = updatedObj;

  localStorage.setItem("movieArr", JSON.stringify(movieArr));
  let card = document.getElementById(updateId);
  card.innerHTML = `<div class="card-header">
                      <div class="row">
                        <div class="col-10">
                              <h2 class="m-0 text-capitalize">${updatedObj.movieName}</h2>
                        </div>
                        <div class="col-2">
                            <h3 class="m-0"><span class="badge ${setBadges(updatedObj.movieRating)}">${updatedObj.movieRating}</span></h3>
                        </div>
                      </div>
                    </div>
                    <div class="card-body p-0">
                        <figure>
                            <img src="${updatedObj.movieImg}" alt="${updatedObj.movieName}" title="${updatedObj.movieName}">
                            <figcaption>
                                <h5 class="m-0 text-capitalize">${updatedObj.movieName}</h5>
                                <p>${updatedObj.movieDescription}</p>
                            </figcaption>
                        </figure>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <button class="btn btn-sm nfx-sec-btn" type="submit" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-sm nfx-pri-btn" type="button" onclick="onremove(this)">Remove</button>
                    </div>`;

  snackBar(`the movie ${updatedObj.movieName} is updated successfully!!!` , `succeess`);
};

showModalBtn.addEventListener("click", onToggle);
closebtn.forEach((btn) => {
  btn.addEventListener("click", onToggle);
});
movieForm.addEventListener("submit", onMovieAdd);
updateBtn.addEventListener("click", onUpdate);
