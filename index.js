const express = require('express');
const app = express();
const port = 3000;
const login = require('./routes/login');
const logout = require('./routes/logout');
const session = require('express-session');

app.use(session({
    secret: '8==D',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('./public'));


app.use(express.json());
app.use('/api/login', login);
app.use('/api/logout', logout);

app.get('/', (req, res) => {
    const html = `<html>

<head>

<script language="JavaScript" src="/scripts/MD5.js"></script>
<script language="JavaScript">
document.addEventListener("keypress", event =>
{
	if(event.key =="t")
	{
		document.getElementById("loginLayer").style.display = "block";
	}
});
function hashing()
{
    if(document.loginform.password.value === "") {
        return;
    } else {
	document.loginform.password.value = hex_md5(document.loginform.password.value);
    }
}
function loginFormCheck()
{
	if(document.loginform.username.value==="")
	{
		alert("Username cannot be empty!");
		return false;
	}
	if(document.loginform.password.value=="")
	{
		alert("Password cannot be empty!");
		return false;
	}
}
</script>

</head>

<body>

<div id="loginLayer">
	<h1>Login to Tricell</h1>
	<form name="loginform" action="/api/login" onSubmit="return loginFormCheck()" method="post">
	Username: <input type="text" name="username" id="username" size="7" maxlength="255" />
	<p />
	Password: <input type="password" name="password" id="password" size="7" maxlength="255" />
	<p />
	<input type="submit" value="Login" onClick="hashing()" /><input type="reset" value="Reset" />
	</form>
</div>

</body>

</html>`;
    res.write(html);
    res.end();
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});