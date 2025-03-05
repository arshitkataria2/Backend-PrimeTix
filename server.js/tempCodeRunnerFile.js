const express = require('express');
const path = require('path');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(cookieParser());

const crypto = require('crypto');
const nonce = crypto.randomBytes(16).toString('base64');

app.use((req, res, next) => {
  res.locals.nonce = nonce; 
  next();
});

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdnjs.cloudflare.com",
          "https://unpkg.com",
          "https://ajax.googleapis.com",
        ],
        scriptSrcElem: [
          "'self'",
          "https://unpkg.com",
          "https://ajax.googleapis.com",
          `'nonce-${nonce}'`, 
        ],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://cdnjs.cloudflare.com",
          "https://fonts.googleapis.com",
          "https://use.fontawesome.com",
          "https://cdn.jsdelivr.net",
        ],
        styleSrcElem: [
          "'self'",
          "https://fonts.googleapis.com",
          "https://use.fontawesome.com",
          "https://cdn.jsdelivr.net",
          "'unsafe-inline'", 
        ],
        imgSrc: [
          "'self'",
          "data:",
          "https://unpkg.com",
          "https://image.tmdb.org", 
        ],
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com",
          "https://use.fontawesome.com",
        ],
        connectSrc: [
          "'self'",
          "https://unpkg.com",
          "https://api.themoviedb.org", 
        ],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
  })
);
app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        message: 'Too many requests, please try again later.',
    })
);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/login.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

const login = require('./Routes/login');
app.use('/', login);

app.use(express.static(path.join(__dirname, 'public')));

const signuproute = require('./Routes/signup');
app.use('/', signuproute);

const indexroute = require('./Routes/index');
app.use('/', indexroute);

const movie1 = require('./Routes/movie1');
app.use('/', movie1);

const movie2 = require('./Routes/movie2');
app.use('/', movie2);

const movie3 = require('./Routes/movie3');
app.use('/', movie3);

const movie4 = require('./Routes/movie4');
app.use('/', movie4);

const movie5 = require('./Routes/movie5');
app.use('/', movie5);

const suggestionsroute = require('./Routes/suggestions');
app.use('/', suggestionsroute);

const membershiproute = require('./Routes/membership');
app.use('/', membershiproute);

const couponroute = require('./Routes/coupon');
app.use('/', couponroute);

const genreroute = require('./Routes/genre');
app.use('/', genreroute);

const profilemakerroute = require('./Routes/profilemaker');
app.use('/', profilemakerroute);

const surveyroute = require('./Routes/survey');
app.use('/', surveyroute);

const scratchcardroute = require('./Routes/scratchcard');
app.use('/', scratchcardroute);

const contactroute = require('./Routes/contact');
app.use('/', contactroute);

const feedbackroute = require('./Routes/feedback');
app.use('/', feedbackroute);

const bookingroute = require('./Routes/booking');
app.use('/', bookingroute);

const applyroute = require('./Routes/apply');
app.use('/', applyroute);

const errorroute = require('./Routes/404');
app.use('/', errorroute);



app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
