const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
    // 6. feladat: Fejezze be a kódot egy új felhasználó regisztrálásához...
    // Javaslat: A kódnak a kérés törzsében megadott 'username' és 'password' adatokat 
    //           kell figyelembe vennie a regisztrációhoz. 
    // Ha a felhasználónév már létezik, azt jeleznie kell, és más hibákat is meg kell mutatnia, 
    //                     például amikor a felhasználónév és a jelszó nincsenek megadva.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
    // 1. feladat: Fejezze be a kódot a boltban elérhető könyvek listájának lekéréséhez, 
    // a: public_users.get('/',function (req, res) { alatt.
    // Javaslat: Használja a JSON.stringify metódust a kimenet szép megjelenítéséhez.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
    // 2. feladat: Fejezze be a kódot a könyv részleteinek lekéréséhez ISBN alapján, 
    // a: public_users.get('/isbn/:isbn',function (req, res) { alatt.
    // Javaslat: Az ISBN-t a kérés paramétereiből kell lekérni.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    // 3. feladat: Fejezze be a kódot a könyv részleteinek lekéréséhez a szerző alapján,
    // a: public_users.get('/author/:author',function (req, res) { alatt.
    // Javaslatok: 1. Szerezze meg az összes kulcsot a 'books' objektumhoz. 
    //             2. Iteráljon a 'books' tömbön, és ellenőrizze, 
    //                hogy a szerző megegyezik-e a kérés paramétereiben megadottal.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    // 4. feladat: Fejezze be a kódot a könyv részleteinek lekéréséhez a cím alapján,
    // a: public_users.get('/title/:title',function (req, res) { alatt.
    // Javaslat: Ez hasonló lesz a 3. gyakorlatra
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    // 5. feladat: Fejezze be a kódot a könyvértékelések lekéréséhez,
    // a: public_users.get('/review/:isbn',function (req, res) { alatt.
    // Javaslat: A könyvértékeléseket az ISBN alapján kell lekérni, 
    //           amely a kérés paramétereiben található.
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// 10. Feladat: Add hozzá a könyvek listájának lekérésére szolgáló kódot, amely elérhető a boltban 
//     (az 1. feladatban elkészítve) Promise callback-ek vagy async-await használatával Axios-szal.
// Kérlek, győződj meg róla, hogy a general.js fájl tartalmazza a boltban elérhető könyvek listájának 
//            lekérésére szolgáló kódot Promise callback-ek vagy async-await használatával Axios-szal.

// 11. Feladat: Add hozzá a könyv részleteinek lekérésére szolgáló kódot ISBN alapján 
// (a 2. feladatban elkészítve) Promise callback-ek vagy async-await használatával Axios-szal.
// Kérlek, győződj meg róla, hogy a general.js fájl tartalmazza a könyv részleteinek lekérésére 
//    szolgáló kódot ISBN alapján Promise callback-ek vagy async-await használatával Axios-szal.

// 12. Feladat: Add hozzá a könyv részleteinek lekérésére szolgáló kódot szerző alapján 
// (a 3. feladatban elkészítve) Promise callback-ek vagy async-await használatával Axios-szal.
// Kérlek, győződj meg róla, hogy a general.js fájl tartalmazza a könyv részleteinek lekérésére 
//  szolgáló kódot szerző alapján Promise callback-ek vagy async-await használatával Axios-szal.

// 13. Feladat: Add hozzá a könyv részleteinek lekérésére szolgáló kódot cím alapján 
// (a 4. feladatban elkészítve) Promise callback-ek vagy async-await használatával Axios-szal.
// Kérlek, győződj meg róla, hogy a general.js fájl tartalmazza a könyv részleteinek lekérésére 
//     szolgáló kódot cím alapján Promise callback-ek vagy async-await használatával Axios-szal. 

module.exports.general = public_users;
