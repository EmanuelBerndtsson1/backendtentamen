const express = require('express');
const router = express.Router();
module.exports = router;

router.get('/', function (req, res) {
    if (!req.session.user) {
        res.writeHead(401, { 'Content-Type': 'text/html' });
        res.write('<b>You are not logged in</b>');
        res.write(`<br />`);
        res.write(`<a href="/">Go to homepage</a>`);
        res.end();
        return;
    }
    else {
    req.session.destroy();
    res.redirect('/');
    }
});