const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req,res) => {
    // Feladat 7: Fejezze be a kódot, amely bejelentkezik egy regisztrált felhasználóként.
    // Javaslat: A kódnak érvényesítenie kell a felhasználót és 
    // be kell jelentkeznie egy ügyfélként,
    // a: 6. gyakorlatban létrehozott felhasználónév és jelszó alapján. 
    // A felhasználói hitelesítő adatokat JWT-ként kell menteni a munkamenethez. 
    // Használja az "customer/login" végpontot.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    // Feladat 8: Fejezze be a kódot egy könyvértékelés hozzáadásához vagy módosításához.
    // Javaslat: Értékelést kell adnia kérésként, és ezt a felhasználónévvel 
    //                    (mely a munkamenetben tárolva van) kell közzétenni. 
    // Ha ugyanaz a felhasználó más értékelést ad meg ugyanarra az ISBN-re, 
    //                          akkor a meglévő értékelést kell módosítani. 
    // Ha egy másik felhasználó jelentkezik be, és értékelést ad meg ugyanarra az ISBN-re, 
    //                      akkor az új értékelésként fog megjelenni ugyanazon ISBN alatt.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

regd_users.delete("/auth/review/:isbn", (req, res) => {
    // Feladat 9: Fejezze be a kódot egy könyvértékelés törléséhez,
    // a: regd_users.delete("/auth/review/:isbn", (req, res) => {
    // Javaslat: Szűrje és törölje az értékeléseket a munkamenet felhasználóneve alapján, 
    //       hogy egy felhasználó csak a saját értékeléseit tudja törölni, és ne másokét.
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
