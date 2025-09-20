const form = document.getElementById('login-form');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const messageArea = document.getElementById('message-area');

form.addEventListener('submit', (event) => {
   
    event.preventDefault();

    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value, 10);

 
    messageArea.textContent = '';
    messageArea.className = '';

    
    if (name === '') {
        messageArea.textContent = 'Please enter your name.';
        messageArea.classList.add('error');
    } else if (isNaN(age) || age < 18) {
        messageArea.textContent = 'You must be 18 or older to log in.';
        messageArea.classList.add('error');
    } else {
        
        messageArea.textContent = `Login successful! Welcome, ${name}.`;
        messageArea.classList.add('success');
        
        
    }
});