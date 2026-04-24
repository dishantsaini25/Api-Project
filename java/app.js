var apiKey = "bad30e18fb03f98644959a373480ff34";
  var searchForm = document.getElementById("searchForm");
  var searchInput = document.getElementById("searchInput");
  var moviesContainer = document.getElementById("moviesContainer");
  var loadMoreBtn = document.getElementById("loadMoreBtn");

  var imageBaseUrl = "https://image.tmdb.org/t/p/w500";
  var backdropBaseUrl = "https://image.tmdb.org/t/p/w780";

  var heroBg = document.getElementById("hero-bg");
  var heroTitle = document.getElementById("hero-title");
  var heroMeta = document.getElementById("hero-meta");
  var heroOverview = document.getElementById("hero-overview");

  var movieModal = document.getElementById("movieModal");
  var movieModalHeader = document.getElementById("movieModalHeader");
  var movieModalTitle = document.getElementById("movieModalTitle");
  var movieModalBody = document.getElementById("movieModalBody");
  var movieModalClose = document.getElementById("movieModalClose");


  var heroMovies = [];
  var heroIndex = 0;
  var heroIntervalId = null;


  var currentPage = 1;
  var currentMode = "popular";
  var currentQuery = "";

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var query = searchInput.value.trim();
    currentPage = 1;

    if (query) {
      currentMode = "search";
      currentQuery = query;
      fetchSearchMovies(true);
    } else {
      currentMode = "popular";
      currentQuery = "";
      fetchPopularMovies(true);
    }
  });

  loadMoreBtn.addEventListener("click", function () {
    currentPage++;
    if (currentMode === "popular") {
      fetchPopularMovies(false);
    } else {
      fetchSearchMovies(false);
    }
  });

  async function fetchPopularMovies(reset) {
    if (reset) {
      moviesContainer.innerHTML = '<div class="loading">Loading popular movies...</div>';
    }

    var url = "https://api.themoviedb.org/3/movie/popular?api_key=" + apiKey +
              "&page=" + currentPage;

    var response = await fetch(url);
    var data = await response.json();

    if (currentPage === 1 && data.results && data.results.length > 0) {
      heroMovies = data.results;
      heroIndex = 0;
      setHero(heroMovies[heroIndex]);
      startHeroAutoScroll();
    }

    if (reset) {
      moviesContainer.innerHTML = "";
    }
    displayMovies(data.results);

    loadMoreBtn.style.display = "block";
  }

  async function fetchSearchMovies(reset) {
    if (reset) {
      moviesContainer.innerHTML = '<div class="loading">Searching movies...</div>';
    }

    var url = "https://api.themoviedb.org/3/search/movie?api_key=" + apiKey +
              "&query=" + encodeURIComponent(currentQuery) +
              "&page=" + currentPage;

    var response = await fetch(url);
    var data = await response.json();

    if (currentPage === 1 && data.results && data.results.length > 0) {
      heroMovies = data.results;
      heroIndex = 0;
      setHero(heroMovies[heroIndex]);
      startHeroAutoScroll();
    }

    if (reset) {
      moviesContainer.innerHTML = "";
    }
    displayMovies(data.results);

    loadMoreBtn.style.display = "block";
  }

  function setHero(movie) {
    if (!movie || !movie.backdrop_path) return;

    var backdropUrl = backdropBaseUrl + movie.backdrop_path;
    heroBg.style.backgroundImage = "url('" + backdropUrl + "')";

    var year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
    var rating = movie.vote_average;

    heroTitle.textContent = movie.title;
    heroMeta.textContent = year + " | Rating: " + rating;
    heroOverview.textContent = movie.overview;
  }

  function startHeroAutoScroll() {
    if (heroIntervalId) {
      clearInterval(heroIntervalId);
    }

    heroIntervalId = setInterval(function () {
      if (!heroMovies.length) return;
      heroIndex++;
      if (heroIndex >= heroMovies.length) {
        heroIndex = 0;
      }
      setHero(heroMovies[heroIndex]);
    }, 5000); 
  }

  function displayMovies(movies) {
    for (var i = 0; i < movies.length; i++) {
      var movie = movies[i];


      if (!movie.poster_path) {
        continue;
      }

      var movieCard = document.createElement("div");
      movieCard.classList.add("movie-card");

      var posterUrl = imageBaseUrl + movie.poster_path;
      var title = movie.title;
      var year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
      var rating = movie.vote_average;
      var votes = movie.vote_count;
      var lang = movie.original_language.toUpperCase();
      var overview = movie.overview;

      movieCard.innerHTML =
        '<img src="' + posterUrl + '" alt="' + title + '" />' +
        '<div class="movie-overlay">' +
          '<div class="movie-title">' + title + '</div>' +
          '<div class="movie-meta">Year: ' + year + ' | Rating: ' + rating + ' | Votes: ' + votes + '</div>' +
          '<div class="movie-meta">Language: ' + lang + '</div>' +
          '<div class="movie-overview">' + overview + '</div>' +
        '</div>';

      movieCard.addEventListener("click", (function (m) {
        return function () {
          setHero(m);
          openMovieModal(m);
        };
      })(movie));

      moviesContainer.appendChild(movieCard);
    }
  }

  function openMovieModal(movie) {
    if (!movie || !movie.backdrop_path) return;

    var backdropUrl = backdropBaseUrl + movie.backdrop_path;
    movieModalHeader.style.backgroundImage = "url('" + backdropUrl + "')";
    movieModalTitle.textContent = movie.title;

    var year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
    var rating = movie.vote_average;
    var votes = movie.vote_count;
    var lang = movie.original_language.toUpperCase();

    movieModalBody.innerHTML =
      "<p><strong>Year:</strong> " + year + "</p>" +
      "<p><strong>Rating:</strong> " + rating + " (" + votes + " votes)</p>" +
      "<p><strong>Language:</strong> " + lang + "</p>" +
      "<p><strong>Overview:</strong> " + movie.overview + "</p>";

    movieModal.style.display = "flex";
  }

  movieModalClose.addEventListener("click", function () {
    movieModal.style.display = "none";
  });

  movieModal.addEventListener("click", function (e) {
    if (e.target === movieModal) {
      movieModal.style.display = "none";
    }
  });

  currentMode = "popular";
  currentPage = 1;
  fetchPopularMovies(true);