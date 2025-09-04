// Lista de livros para sugerir
const books = [
    "Dom Casmurro - Machado de Assis",
    "Grande Sertão: Veredas - João Guimarães Rosa",
    "Memórias Póstumas de Brás Cubas - Machado de Assis",
    "O Alquimista - Paulo Coelho",
    "Capitães da Areia - Jorge Amado",
    "A Hora da Estrela - Clarice Lispector",
    "Ensaio sobre a Cegueira - José Saramago",
    "O Pequeno Príncipe - Antoine de Saint-Exupéry",
    "1984 - George Orwell",
    "Cem Anos de Solidão - Gabriel García Márquez"
];

// Captura os elementos no DOM
const bookTitleElement = document.getElementById('book-title');
const newBookBtn = document.getElementById('new-book-btn');

// Função para mostrar um livro aleatório
function showRandomBook() {
    const randomIndex = Math.floor(Math.random() * books.length);
    bookTitleElement.textContent = books[randomIndex];
    bookTitleElement.style.color = "#b58900"; // mudar cor do texto para dar destaque
}

// Adiciona listener para o clique no botão
newBookBtn.addEventListener('click', showRandomBook);
