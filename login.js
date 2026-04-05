function register()
{

let username = document.getElementById("registerUsername").value;

let password = document.getElementById("registerPassword").value;


/* Check empty fields */

if(username == "" || password == "")
{

document.getElementById("message").innerHTML =
"⚠ Please enter username and password";

return;

}


/* Get stored users list */

let users = JSON.parse(localStorage.getItem("users")) || [];


/* Check duplicate username */

let userExists = users.find(user => user.username === username);


if(userExists)
{

document.getElementById("message").innerHTML =
"❌ Username already exists. Please login.";

return;

}


/* Save new user */

users.push({

username: username,

password: password

});


localStorage.setItem("users", JSON.stringify(users));


document.getElementById("message").innerHTML =
"✅ Registration successful! Now login.";

}



function login()
{

let username = document.getElementById("loginUsername").value;

let password = document.getElementById("loginPassword").value;


/* Get stored users */

let users = JSON.parse(localStorage.getItem("users")) || [];


/* Check login match */

let validUser = users.find(
user => user.username === username &&
user.password === password
);


if(validUser)
{

sessionStorage.setItem("loggedIn", "true");

sessionStorage.setItem("currentUser", username);

window.location.href = "home.html";

}

else
{

document.getElementById("message").innerHTML =
"❌ Invalid login details";

}

}