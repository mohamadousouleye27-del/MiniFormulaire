const form = document.getElementById('form');
const nom = document.querySelector('#nom');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const message = document.getElementById('message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (nom.value.trim() === '') {
        message.textContent = 'Le nom est obligatoire.';
        message.style.color = 'red';
    } else if (email.value.trim() === '') {
        message.textContent = 'L\'email est obligatoire.';
        message.style.color = 'red';
    } else if (password.value.trim() === '') {
        message.textContent = 'Le mot de passe est obligatoire.';
        message.style.color = 'red'; 
    } else if (password.value.trim().length < 6) {
        message.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
        message.style.color = 'red';
    } else {
        message.textContent = 'Bienvenue ' + nom.value.trim() + ', votre inscription a été effectuée avec succès. !';
        message.style.color = 'green';
    }

    form.reset();
    nom.focus();
});