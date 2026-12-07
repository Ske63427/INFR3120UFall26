var express = require('express');
var router = express.Router();
var Item = require('../models/Item')
let passport = require('passport');
let userModel = require('../models/user');
let User = userModel.User;

/* GET home page. */
router.get('/', async function(req, res, next) {
  try {
    const items = await Item.find().sort({createdAt: -1});
    res.render('index', {
      title: 'CampusFind',
      items,
      user: req.user,
      displayName: req.user ? req.user.displayName : ''
    });
  } catch (err) {
    next(err);
  }
});

router.get('/login', (req, res, next) => {
  if (!req.user) {
    res.render('login', {
      title: 'Login',
      message: req.flash('loginMessage'),
      displayName: req.user ? req.user.displayName : ''
    });
  }
  else {
    return res.redirect('/');
  }
});

router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash('loginMessage', 'Authentication Error');
      return res.redirect('/login');
    }
    req.login(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.redirect('/#browse');
    });
  })(req, res, next);
});

router.get('/register', (req, res, next) => {
  if (!req.user) {
    res.render('register', {
      title: 'Register',
      message: req.flash('registerMessage'),
      displayName: req.user ? req.user.displayName : ''
    });
  }
  else {
    return res.redirect('/');
  }
});

router.post('/register', async (req, res, next) => {
  try {
    let newUser = new User({
      username: req.body.username,
      email: req.body.email,
      displayName: req.body.displayName
    });
    await User.register(newUser, req.body.password);
    return passport.authenticate('local')(req, res, () => {
      return res.redirect('/#browse');
    });
  }
  catch (err) {
    console.log('Error inserting the new User: ', err);
    if (err.name === 'UserExistsError') {
      req.flash('registerMessage', 'User already exist');
    }
    else {
      req.flash('registerMessage', 'Registration Error');
    }
    return res.redirect('/register');
  }
});

function logout(req, res, next) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
}
router.get('/logout', logout);
router.post('/logout', logout);

module.exports = router;
