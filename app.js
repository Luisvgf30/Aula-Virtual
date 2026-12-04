require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
const fileUpload = require('express-fileupload');

var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const flash = require('connect-flash');
const session = require('express-session');
const passport = require('passport');

var app = express();
app.use(fileUpload({
  limits: { fileSize: 10 * 1024 * 1024 },
  abortOnLimit: true
}));

require('./database');
require('./passport/local-auth');

var usersRouter = require('./routes/users');
var asignaturasRouter = require('./routes/asignaturas');
var aulavirtualRouter = require('./routes/aulavirtual');

app.set('port', process.env.PORT || 3000);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/public", express.static(path.resolve(__dirname + '/public')));

const sessionSecret = process.env.SESSION_SECRET || 'dev-secret-cambia-esto';
if (!process.env.SESSION_SECRET) {
  console.warn('SESSION_SECRET no está definido; usando un valor de desarrollo.');
}

app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false
}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use((req, res, next) => {
  app.locals.signinMessage = req.flash('signinMessage');
  app.locals.signupMessage = req.flash('signupMessage');
  app.locals.user = req.user;
  next();
});

app.use('/', usersRouter);
app.use('/', asignaturasRouter);
app.use('/', aulavirtualRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
