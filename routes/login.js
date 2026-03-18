const express = require('express');
const session = require('express-session');
const router = express.Router();

const users = [
  {
    "fullname": "Henry Travis",
    "username": "htravis",
    "password": "9dc433c3829a2b15d95f17272487a703"
  },
  {
    "fullname": "Thomas Travis",
    "username": "ttravis",
    "password": "117aaa088b36e1cc81393b6d3c2087b2"
  },
  {
    "fullname": "Albert Wesker",
    "username": "awesker",
    "password": "b4f33622f4be434effffc81770d3b961"
  }
]

router.post('/', (req, res) => {
    const { username, password } = req.body;

    let htmloutput = "";

    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        htmloutput += 'You entered incorrect credentials';
        res.writeHead(401, { 'Content-Type': 'text/html' });
        res.write(htmloutput);
        res.write(`<br />`);
        res.write(`<a href="/">Try again</a>`);
        res.end();
        return;
    }

    else {
        req.session.user = user.fullname;
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<b>Login successful</b>');
        res.write(`<br />`);
        res.write(`Welcome, ${user.fullname}`);
        res.write(`<br />`);
        res.write(`<a href="/api/logout">Logout</a>`);
        res.end();
    }
});

module.exports = router;