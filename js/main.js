'use strict';


const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');


function openModalAuth() {
    modalAuth.classList.add('is-open');
}


function closeModalAuth() {
    modalAuth.classList.remove('is-open');
    loginInput.style.borderColor = '';
}


function logIn(event) {
    event.preventDefault();
    
    const login = loginInput.value.trim();

    if (!login) {

        loginInput.style.borderColor = 'red';
        return;
    }

    loginInput.style.borderColor = '';
    

    localStorage.setItem('deliveryUser', login);
    

    closeModalAuth();
    
 
    showAuthorized();
    
   
    logInForm.reset();
}


function showAuthorized() {
    const user = localStorage.getItem('deliveryUser');
    
    if (user) {
       
        userName.textContent = user;
        userName.style.display = 'inline';
        
      
        buttonAuth.style.display = 'none';
        
       
        buttonOut.style.display = 'flex';
    }
}

function logOut() {

    localStorage.removeItem('deliveryUser');
    

    userName.textContent = '';
    userName.style.display = 'none';
    
  
    buttonAuth.style.display = 'flex';
    
   
    buttonOut.style.display = 'none';
}


buttonAuth.addEventListener('click', openModalAuth);
closeAuth.addEventListener('click', closeModalAuth);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', logOut);


showAuthorized();
