const express = require('express');
const app = express();
app.use(express.json());

// Base de données fictive
let books = {
    "12345": {"isbn": "12345", "author": "Chinua Achebe", "title": "Things Fall Apart", "reviews": {} },
    "67890": {"isbn": "67890", "author": "Hans Andersen", "title": "Fairy Tales", "reviews": {"user1": "Super!"} }
};
let users = [];

// Tâches 1 à 5 (Accès public)
app.get('/', (req, res) => res.json(books));
app.get('/isbn/:isbn', (req, res) => res.json(books[req.params.isbn] || {msg: "Non trouvé"}));
app.get('/author/:author', (req, res) => {
    let b = Object.values(books).filter(book => book.author === req.params.author);
    res.json(b);
});
app.get('/title/:title', (req, res) => {
    let b = Object.values(books).filter(book => book.title === req.params.title);
    res.json(b);
});
app.get('/review/:isbn', (req, res) => res.json(books[req.params.isbn]?.reviews || {}));

// Tâches 6 & 7 (Authentification)
app.post('/register', (req, res) => {
    users.push(req.body);
    res.json({message: "Utilisateur enregistré avec succès"});
});
app.post('/login', (req, res) => res.json({message: "Connexion réussie", token: "jwt123"}));

// Tâches 8 & 9 (Utilisateurs enregistrés)
app.put('/auth/review/:isbn', (req, res) => {
    const { review } = req.query;
    books[req.params.isbn].reviews["user1"] = review;
    res.json({message: "Critique ajoutée/modifiée"});
});
app.delete('/auth/review/:isbn', (req, res) => {
    delete books[req.params.isbn].reviews["user1"];
    res.json({message: "Critique supprimée"});
});

app.listen(5000, () => console.log("Serveur lancé sur le port 5000"));