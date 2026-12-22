const form = document.getElementById('form');
const nom = document.querySelector('#nom');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const message = document.getElementById('message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (nom.value === '') {
        message.textContent = 'Le nom est obligatoire.';
        message.style.color = 'red';
    } else if (email.value === '') {
        message.textContent = 'L\'email est obligatoire.';
        message.style.color = 'red';
    } else if (password.value === '') {
        message.textContent = 'Le mot de passe est obligatoire.';
        message.style.color = 'red'; 
    } else{
        message.textContent = 'Bienvenue ' + nom.value + ', votre inscription a été effectuée avec succès. !';
        message.style.color = 'green';
    }

    form.reset();
    nom.focus();
});