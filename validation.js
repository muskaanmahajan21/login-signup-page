const form = document.getElementById('form');
const error_message = document.getElementById('error-message');
const firstname_input = document.getElementById('firstname-input');
const email_input = document.getElementById('email-input');
const password_input = document.getElementById('password-input');
const repeat_input = document.getElementById('repeat-input');
const allInputs = [firstname_input, email_input, password_input, repeat_input].filter(input => input !== null);
const password_requirements = document.getElementById('password-requirements');
const req_length = document.getElementById('req-length');
const req_uppercase = document.getElementById('req-uppercase');
const req_symbol = document.getElementById('req-symbol');
const req_number = document.getElementById('req-number');

function checkPasswordStrength() {
   
    if (!password_input || !password_requirements) return; 

    const password = password_input.value;
    const uppercaseRegex = /[A-Z]/; 
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/; 
    const numberRegex = /[0-9]/; 
    req_length?.classList.toggle('valid', password.length >= 8);
    req_uppercase?.classList.toggle('valid', uppercaseRegex.test(password));
    req_symbol?.classList.toggle('valid', specialCharRegex.test(password));
    req_number?.classList.toggle('valid', numberRegex.test(password));
}

function getSignupFormErrors(firstname, email, password, confirmpassword) {
    let errors = [];
    const uppercaseRegex = /[A-Z]/; 
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/; 
    const numberRegex = /[0-9]/; 
    
    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/; 

    // First Name (Username) checks
    if (!firstname || firstname.trim() === '') {
        errors.push('First name is required');
        firstname_input.parentElement.classList.add('incorrect');
    } else if (firstname.length < 3) {
    
        errors.push('Username must be at least 3 characters long');
        firstname_input.parentElement.classList.add('incorrect');
    } else if (!usernameRegex.test(firstname)) {

        errors.push('Enter a valid username (letters, numbers, underscores, or hyphens only)');
        firstname_input.parentElement.classList.add('incorrect');
    }


    // Email check
    if (!email || email.trim() === '') {
        errors.push('Email is required');
        email_input.parentElement.classList.add('incorrect'); 
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email.trim())) {
        errors.push('Enter a valid email address'); 
        email_input.parentElement.classList.add('incorrect'); 
    }

    // Password checks
    if (!password || password.trim() === '') {
        errors.push('Password is required');
        password_input.parentElement.classList.add('incorrect');
    } else {
        if (password.length < 8) {
            errors.push('Password must be at least 8 characters long');
            password_input.parentElement.classList.add('incorrect');
        } 
        if (!uppercaseRegex.test(password)) {
            errors.push('Password must contain at least one uppercase letter');
            password_input.parentElement.classList.add('incorrect');
        }
        if (!specialCharRegex.test(password)) {
            errors.push('Password must contain at least one special symbol (!@#$%^&*...)');
            password_input.parentElement.classList.add('incorrect');
        }
        if (!numberRegex.test(password)) {
            errors.push('Password must contain at least one number (0-9)');
            password_input.parentElement.classList.add('incorrect');
        }
    }        
  // Confirm Password check
    if (password && confirmpassword && password !== confirmpassword){
        errors.push('Enter correct Confirm password'); 
        if (repeat_input) { 
            repeat_input.parentElement.classList.add('incorrect');
            repeat_input.value = '';
        }
    }

return errors;
}


function getLoginFormErrors(email, password) {
    let errors = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email || email.trim() === '') {
        errors.push('Email is required');
        email_input.parentElement.classList.add('incorrect');
    } else if (email && !emailRegex.test(email.trim())) {
        errors.push('Please enter a valid email address');
        email_input.parentElement.classList.add('incorrect');
    }
    
    if (!password || password.trim() === '') {
        errors.push('Password is required');
        password_input.parentElement.classList.add('incorrect');
    }
    
    return errors;
}

if (password_input && password_requirements) {
    password_input.addEventListener('focus', () => {
        password_requirements.style.display = 'block';
        checkPasswordStrength(); 
    });

    password_input.addEventListener('blur', () => {
        password_requirements.style.display = 'none';
    });

    password_input.addEventListener('input', checkPasswordStrength);
}

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('incorrect')) {
            input.parentElement.classList.remove('incorrect');
        }
        error_message.innerText = ' ';
    });
});

if (firstname_input) {
    firstname_input.addEventListener('blur', checkFirstNameValidity);
}

if (email_input) {
    email_input.addEventListener('blur', checkEmailValidity);

}

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isSignupForm = !!firstname_input; 
        let errors = [];
        
        if (isSignupForm) {
            errors = getSignupFormErrors(
                firstname_input.value, 
                email_input.value, 
                password_input.value, 
                repeat_input.value
            );

            if (errors.length > 0) {
                error_message.style.color = 'red';
                error_message.innerText = errors.join(', ');
            } else {
                error_message.style.color = 'green';
                error_message.innerText = 'Registration successful! Redirecting to login...';

                setTimeout(() => { window.location.href = 'login.html'; }, 0); 
            }
        } else {
            errors = getLoginFormErrors(
                email_input.value, 
                password_input.value
            );

            if (errors.length > 0) {
                error_message.style.color = 'red';
                error_message.innerText = errors.join(', ');
            } else {
                error_message.style.color = 'green';
                error_message.innerText = 'Login successful!';
            }
        }
    });
}

function checkEmailValidity() {
    
    if (!email_input) return;

    const email = email_input.value.trim();
    const emailParent = email_input.parentElement;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    emailParent.classList.remove('incorrect');
    
    error_message.innerText = ''; 
    if (email !== '' && !emailRegex.test(email)) {
        emailParent.classList.add('incorrect');
        error_message.style.color = 'red';
        error_message.innerText = 'Enter a valid email address';
        
    } else if (email === '') {
        error_message.innerText = '';
    }
}
function checkFirstNameValidity() {
    if (!firstname_input) return;

    const firstname = firstname_input.value.trim();
    const firstnameParent = firstname_input.parentElement;
    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/; 

    firstnameParent.classList.remove('incorrect');
    error_message.innerText = '';
    
    if (firstname === '') {
        
        return; 
    } 
    
    if (firstname.length < 3) {
      
        firstnameParent.classList.add('incorrect');
        error_message.style.color = 'red';
        error_message.innerText = 'Username must be at least 3 characters long';
    } else if (!usernameRegex.test(firstname)) {
     
        firstnameParent.classList.add('incorrect');
        error_message.style.color = 'red';
        error_message.innerText = 'Enter a valid username (letters, numbers, underscores, or hyphens only)';
    }
}