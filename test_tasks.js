const axios = require('axios');
const API_URL = "http://localhost:5000";

// Tâche 10 : Callback asynchrone (async/await)
const getAllBooks = async () => {
    const res = await axios.get(`${API_URL}/`);
    console.log("Tâche 10 (Tous les livres) :", res.data);
};

// Tâche 11 : Recherche par ISBN (Promesses)
const getByISBN = (isbn) => {
    axios.get(`${API_URL}/isbn/${isbn}`)
        .then(res => console.log("Tâche 11 (ISBN) :", res.data))
        .catch(err => console.error(err));
};

// Tâche 12 : Par Auteur
const getByAuthor = async (author) => {
    const res = await axios.get(`${API_URL}/author/${author}`);
    console.log("Tâche 12 (Auteur) :", res.data);
};

// Tâche 13 : Par Titre
const getByTitle = async (title) => {
    const res = await axios.get(`${API_URL}/title/${title}`);
    console.log("Tâche 13 (Titre) :", res.data);
};

// Exécution
getAllBooks();
getByISBN("12345");
getByAuthor("Chinua Achebe");
getByTitle("Fairy Tales");
