const express = require('express');
const path = require('path');
const router = express.Router();

function view1Image() {
    return `<img src="img/enter/enter1.webp" class="card-img" alt="">`;
}

function view2Image()
{
  return `<img src="img/enter/enter2.webp" class="card-img" alt="">`;
}

function view3Image()
{
  return `<img src="img/enter/enter3.webp" class="card-img" alt="">`;
}

function view4Image()
{
  return `<img src="img/enter/enter4.webp" class="card-img" alt="">`;
}

function view5Image()
{
  return `<img src="img/enter/enter5.webp" class="card-img" alt="">`;
}

function view6Image()
{
  return `<img src="img/enter/enter6.webp" class="card-img" alt="">`;
}

function view7Image()
{
  return `<img src="img/enter/enter7.webp" class="card-img" alt="">`;
}

function view8Image()
{
  return `<img src="img/enter/enter8.webp" class="card-img" alt="">`;
}

function view9Image()
{
  return `<img src="img/enter/enter9.webp" class="card-img" alt="">`;
}
function view10Image()
{
  return `<img src="img/enter/enter10.webp" class="card-img" alt="">`;
}
function view11Image()
{
  return `<img src="img/enter/enter11.webp" class="card-img" alt="">`;
}
function view12Image()
{
  return `<img src="img/enter/enter12.webp" class="card-img" alt="">`;
}


const tmdbScript = () => {
    return `
        $(document).ready(function () {
            const apiKey = 'f32610b2df41c32a0a769a49ed760862';
            const apiUrl = "https://api.themoviedb.org/3/movie/popular?api_key=" + apiKey + "&language=en-US&page=1&region=IN";

            $.get(apiUrl, function (data) {
                const movies = data.results.slice(0, 5);
                updateMovieCards(movies);
                if (movies.length > 3) {
                    fetchMovieTrailer(movies[3].id);
                    updateFirstMovieDetails(movies[3]);
                    document.title = movies[3].title;
                }
            }).fail(function (jqXHR, textStatus, errorThrown) {
                console.error("Error fetching data: ", textStatus, errorThrown);
            });

            function updateMovieCards(movies) {
                $('#movies-container .card-container').empty(); 
                const staticLinks = [
                    '/movie1',
                    '/movie2',
                    '/movie3',
                    '/movie4',
                    '/movie5'
                ]; 

                movies.forEach((movie, index) => {
                    const imgSrc = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
                    const title = movie.title;
                    const genres = movie.genre_ids.map(getGenreById).join('/') || 'Unknown Genre';
                    const rating = (movie.vote_average * 10).toFixed(0);
                    const movieLink = staticLinks[index]; 

                    const movieCard = \`
                        <a href="\${movieLink}" class="movie" data-id="\${movie.id}">
                            <div class="card">
                                <img src="\${imgSrc}" class="card-img" alt="\${title}">
                                <div class="card-body">
                                    <ion-icon name="heart-sharp" class="heart-icon" style="cursor: pointer;" onclick="toggleFavorite(event)"></ion-icon>
                                    <p>\${rating}%</p>
                                </div>
                            </div>
                            <h3>\${title}</h3>
                            <p class="detail">\${genres}</p>
                        </a>
                    \`;
                    $('#movies-container .card-container').append(movieCard);
                });
            }

            function updateFirstMovieDetails(movie) {
                const imgSrc = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
                const rating = (movie.vote_average * 10).toFixed(0);
            
                $('#first-movie-title').text(movie.title);
                $('#first-movie-genre').text(movie.genre_ids.map(id => getGenreById(id)).join('/') || 'Unknown Genre');
                $('#movie-trailer').attr('src', "https://www.youtube.com/embed/" + (movie.trailer_id || '')); 

                $('.patta-img').attr('src', imgSrc);
                $('.patta-body p').text(rating + "%");
            }

            function getGenreById(id) {
                const genreMapping = {
                    28: 'Action',
                    12: 'Adventure',
                    16: 'Animation',
                    35: 'Comedy',
                    80: 'Crime',
                    99: 'Documentary',
                    18: 'Drama',
                    14: 'Fantasy',
                    27: 'Horror',
                    10402: 'Music',
                    9648: 'Mystery',
                    10749: 'Romance',
                    878: 'Science Fiction',
                    10770: 'TV Movie',
                    53: 'Thriller',
                    10752: 'War',
                    37: 'Western',
                };
                return genreMapping[id] || 'Unknown Genre';
            }

            $('#movies-container').on('click', '.movie', function (event) {
                const movieId = $(this).data('id');
                fetchMovieTrailer(movieId);
            });
        
            function fetchMovieTrailer(movieId) {
                const trailerUrl = "https://api.themoviedb.org/3/movie/" + movieId + "/videos?api_key=" + apiKey + "&language=en-US";
                $.get(trailerUrl, function (data) {
                    const trailer = data.results.find(video => video.type === 'Trailer');
                    if (trailer) {
                        $('#movie-trailer').attr('src', "https://www.youtube.com/embed/" + trailer.key);
                    } else {
                        console.warn("No trailer found for this movie.");
                    }
                }).fail(function (jqXHR, textStatus, errorThrown) {
                    console.error("Error fetching trailer: ", textStatus, errorThrown);
                });
            }
        });

        function toggleFavorite(event) {
            const heartIcon = event.target;
            heartIcon.classList.toggle('favorite');
        }

        function selectCity() {
            var city = document.getElementById('citySelect').value;
            document.querySelector('.location').innerHTML = city + ' <ion-icon name="caret-down-sharp"></ion-icon>';
            document.getElementById('dropdownModal').style.display = 'none';
        }
        
        window.onclick = function(event) {
            var dropdownModal = document.getElementById('dropdownModal');
            var signinModal = document.getElementById('id01');

            if (event.target == dropdownModal) {
                dropdownModal.style.display = 'none';
            }
            if (event.target == signinModal) {
                signinModal.style.display = 'none';
            }

            var dropdownMenu = document.getElementById('dropdownMenu');
            if (event.target !== dropdownMenu && !dropdownMenu.contains(event.target) && !event.target.matches('.location')) {
                dropdownMenu.style.display = 'none';
            }
        };
        
        function toggleCityModal() {
            var dropdownModal = document.getElementById('dropdownModal');
            dropdownModal.style.display = 'flex';  
        }
    `;
};

const slideScript = () => {
    return `
        const slideContainer = document.querySelector('.container');
        const slide = document.querySelector('.slides');
        const nextBtn = document.getElementById('next-btn');
        const prevBtn = document.getElementById('prev-btn');
        const interval = 3000;

        let slides = document.querySelectorAll('.slide');
        let index = 1;
        let slideId;

        const firstClone = slides[0].cloneNode(true);
        const lastClone = slides[slides.length - 1].cloneNode(true);

        firstClone.id = 'first-clone';
        lastClone.id = 'last-clone';

        slide.append(firstClone);
        slide.prepend(lastClone);

        const slideWidth = slides[index].clientWidth;

        slide.style.transform = "translateX(" + (-slideWidth * index) + "px)";

        console.log(slides);

        const startSlide = () => {
            slideId = setInterval(() => {
                moveToNextSlide();
            }, interval);
        };

        const getSlides = () => document.querySelectorAll('.slide');

        slide.addEventListener('transitionend', () => {
            slides = getSlides();
            if (slides[index].id === firstClone.id) {
                slide.style.transition = 'none';
                index = 1;
                slide.style.transform = "translateX(" + (-slideWidth * index) + "px)";
            }

            if (slides[index].id === lastClone.id) {
                slide.style.transition = 'none';
                index = slides.length - 2;
                slide.style.transform = "translateX(" + (-slideWidth * index) + "px)";
            }
        });

        const moveToNextSlide = () => {
            slides = getSlides();
            if (index >= slides.length - 1) return;
            index++;
            slide.style.transition = '.7s ease-out';
            slide.style.transform = "translateX(" + (-slideWidth * index) + "px)";
        };

        const moveToPreviousSlide = () => {
            if (index <= 0) return;
            index--;
            slide.style.transition = '.7s ease-out';
            slide.style.transform = "translateX(" + (-slideWidth * index) + "px)";
        };

        slideContainer.addEventListener('mouseenter', () => {
            clearInterval(slideId);
        });

        slideContainer.addEventListener('mouseleave', startSlide);
        nextBtn.addEventListener('click', moveToNextSlide);
        prevBtn.addEventListener('click', moveToPreviousSlide);

        startSlide();

        $(document).ready(function () {
            const apiKey = 'f32610b2df41c32a0a769a49ed760862';
            const apiUrl = "https://api.themoviedb.org/3/movie/popular?api_key=" + apiKey + "&language=en-US&page=1&region=IN";

            $.get(apiUrl, function (data) {
                const movies = data.results.slice(0, 5);

                $('#movies-container a').each(function (index) {
                    const movie = movies[index];

                    if (movie) {
                        const imgSrc = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
                        const title = movie.title;
                        const genres = movie.genre_ids.map(id => getGenreById(id)).join(', ') || 'Unknown Genre';
                        const rating = (movie.vote_average * 10).toFixed(0);

                        $(this).find('.card-img').attr('src', imgSrc); 
                        $(this).find('h3').text(title);
                        $(this).find('.detail').text(genres); 
                        $(this).find('.card-body p').text(rating + "%"); 
                    } else {
                        $(this).find('.card-img').attr('src', 'img/poster/placeholder.jpg');
                        $(this).find('h3').text('No Title Available');
                        $(this).find('.detail').text('Unknown Genre');
                        $(this).find('.card-body p').text('No Rating');
                    }
                });

                const slides = $('.slides .slide');
                let currentIndex = 0;
                const totalSlides = slides.length;

                slides.eq(currentIndex).addClass('active');

                function nextSlide() {
                    slides.eq(currentIndex).removeClass('active');
                    currentIndex = (currentIndex + 1) % totalSlides;
                    slides.eq(currentIndex).addClass('active'); 
                }

                function prevSlide() {
                    slides.eq(currentIndex).removeClass('active');
                    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; 
                    slides.eq(currentIndex).addClass('active'); 
                }

                $('#next-btn').click(nextSlide);
                $('#prev-btn').click(prevSlide);

                setInterval(nextSlide, 5000);

                $('.slides .slide img').each(function (index) {
                    const movie = movies[index];
                    if (movie && movie.backdrop_path) {
                        const bannerSrc = "https://image.tmdb.org/t/p/w1280" + movie.backdrop_path;
                        
                        $(this).attr('src', bannerSrc);
                        $(this).css({
                            'width': '1270px',
                            'height': '300px',
                            'object-fit': 'fill',
                            'object-position': 'center'
                        });
                    } else {
                        $(this).attr('src', 'img/banner-placeholder.jpg');
                    }
                });
            });

            function getGenreById(id) {
                const genreMapping = {
                    28: 'Action',
                    12: 'Adventure',
                    16: 'Animation',
                    35: 'Comedy',
                    80: 'Crime',
                    99: 'Documentary',
                    18: 'Drama',
                    10751: 'Family',
                    14: 'Fantasy',
                    36: 'History',
                    27: 'Horror',
                    10402: 'Music',
                    9648: 'Mystery',
                    10749: 'Romance',
                    878: 'Science Fiction',
                    10770: 'TV Movie',
                    53: 'Thriller',
                    10752: 'War',
                    37: 'Western',
                };
                return genreMapping[id] || 'Unknown Genre';
            }
        });
    `;
};

router.get('/movie4', (req, res) => {
    res.render('movie4', { slideScript: slideScript(), tmdbScript: tmdbScript(), view1Image: view1Image(), view2Image: view2Image(), view3Image: view3Image(),view4Image: view4Image(),
        view5Image: view5Image(), view6Image: view6Image(), view7Image: view7Image(), view8Image: view8Image(), view9Image: view9Image(), view10Image: view10Image(), view11Image: view11Image(), view12Image: view12Image() });
});

module.exports = router;