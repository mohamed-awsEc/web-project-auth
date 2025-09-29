const express  = require('express');
const session = require('express-session'); 

const app = express();
const port = 3000;
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {  secure: false}
}));

function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  } 
    res.status(401).send('unauthorized: pleas log in. ');
  
}

function isAdmin(req, res, next) {
  if (req.session && req.session.userId) {
    if (req.session.role === 'admin') {

    return next();
  } else {
    res.status(403).send('forbidden: you do not have access');
  }
} else {
  res.status(401).send('unauthorized: pleas log in.');
}
}


app.get('/login-test', (req,res)=> {
    req.session.userId = 'user123'; 
    req.session.role = 'user'; 
    res.send('Logged in successfully');
});
app.get('/login-admin-test', (req, res) => {
    req.session.userId = 'admin456';
    req.session.role = 'admin';
    res.send('Welcome as the admin');
});
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
    if(err) {
        return res.status(500).send('Error logging out');
    }
    res.send('Logged out successfully');
});
});
app.get('/dashboard', isAuthenticated, (req, res) => {
    res.send('Welcome to your dashboard User ID: ' + req.session.userId);
});
app.get('/admin', isAuthenticated, isAdmin, (req, res) => {
    res.send('Welcome to the admin panel User ID: ' + req.session.userId);
});
app.get('/', (req, res) => {
    res.send('hello world and welcome to the home page in our auth system');
});
app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});