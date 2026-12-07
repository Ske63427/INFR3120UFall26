const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}

function cleanBody(body) {
    if (!body.date) delete body.date;
    return body;
}

router.post('/', async (req, res, next) => {
    try {
        await Item.create(cleanBody(req.body));
        res.redirect('/#browse');
    } catch (err) {
        next(err);
    }
});

router.post('/:id/edit', requireAuth, async (req, res, next) => {
    try {
        await Item.findByIdAndUpdate(req.params.id, cleanBody(req.body), { runValidators: true });
        res.redirect('/#browse');
    } catch (err) {
        next(err);
    }
});

router.post('/:id/delete', requireAuth, async (req, res, next) => {
    try {
        await Item.findByIdAndDelete(req.params.id);
        res.redirect('/#browse');
    } catch (err) {
        next(err);
    }
});

module.exports = router;