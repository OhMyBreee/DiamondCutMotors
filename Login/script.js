const signUpButton = document.getElementById('signUp');
const container = document.getElementById('container');
const signInOverlayButton = document.getElementById('signInOverlay');
signUpButton.addEventListener('click', () => {
	container.classList.add("right-panel-active");
});

signInOverlayButton.addEventListener('click', () => {
	container.classList.remove('right-panel-active');
});

// const submitButton = document.querySelector('#submit-btn');
// console.log(submitButton);

// document.getElementById('sign-in-form+').addEventListener('submit', validateForm);

function validateForm(e)
{
    // console.log(e);
    // console.log("Hello World");
    e.preventDefault();

    // ambil value dari element
    var emailAddress = document.getElementById('email');
    var password = document.getElementById('password');
    
    // ambil element error message
    var errorEmail = document.getElementById('errorMessage-email');
    var errorPass = document.getElementById('errorMessage-password');
    // konsongin errormessagenya
    errorEmail.innerText = "";
    errorPass.innerText = "";
    
    let atSymbol = emailAddress.value.indexOf("@");
    let dotSymbol = emailAddress.value.lastIndexOf(".");
    let spaceSymbol = emailAddress.value.indexOf(" "); 

    console.log(emailAddress.value);
        console.log(password.value);
    
    if((atSymbol != -1) && (atSymbol != 0) && (dotSymbol != -1) && (dotSymbol != 0) && (dotSymbol > atSymbol + 1) && 
    (emailAddress.value.length > dotSymbol + 1) && (spaceSymbol == -1)) {
        if(password.value.length<8){
            errorPass.innerText = "Input correct password";
            return;
        }else{
            window.location.href = "../Home Page/index.html";
            
        }
    }else{
        console.log(atSymbol != -1);
        console.log(atSymbol != 0);
        console.log(dotSymbol != -1);
        console.log(dotSymbol != 0);
        console.log(dotSymbol > atSymbol + 1);
        console.log(emailAddress.value.length> dotSymbol + 1);
        console.log(spaceSymbol == -1);

        console.log(atSymbol);
        console.log(dotSymbol);
        console.log(spaceSymbol);
        console.log(emailAddress.value);
        console.log(password.value);

        
        errorEmail.innerText = "Enter correct email";
        return;
    }
    
}

function SignUpPage(){
    container.classList.remove("right-panel-active");
}
function LoginPage(){
    container.classList.add("right-panel-active");
}
function validateSignUp(event) {
    event.preventDefault();

    const username = document.getElementById('signup-username').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const confirmPassword = document.getElementById('signup-confirm-password').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const phoneNumber = document.getElementById('signup-phone-number').value.trim();

    let isValid = true;

    // Clear previous error messages
    document.getElementById('errorMessage-username').innerText = '';
    document.getElementById('errorMessage-password').innerText = '';
    document.getElementById('errorMessage-password-2').innerText = '';
    document.getElementById('errorMessage-email').innerText = '';
    document.getElementById('errorMessage-number').innerText = '';

    // Username validation
    if (username === ''||username.includes(' ')) {
        document.getElementById('errorMessage-username').innerText = 'Username is required';
        isValid = false;
    }else if(username.includes(' ')){
        document.getElementById('errorMessage-username').innerText = 'Username cannot have space';
    }
    // Password validation
    if (password === '') {
        console.log('password is incorrect');
        document.getElementById('errorMessage-password').innerText = 'Password is required';
        isValid = false;
    } else if (password.length < 8) {
        console.log(document.getElementById('errorMessage-password').innerText);
        // document.getElementById('errorMessage-password').innerText = 'Password is not long enough';
        isValid = false;
    }

    // Confirm password validation
    if (confirmPassword !== password) {
        document.getElementById('errorMessage-password-2').innerText = 'Passwords do not match';
        isValid = false;
    }

    // Email validation
    if (email === '' || !email.includes('@') || !email.includes('.')) {
        document.getElementById('errorMessage-email').innerText = 'Invalid email address';
        isValid = false;
    }

    // Phone number validation (basic example)
    if (phoneNumber === '' || phoneNumber.length < 10) {
        console.log('phonenumber is incorrect');
        document.getElementById('errorMessage-number').innerText = 'Invalid phone number';
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        // Submit the form or handle successful validation
        window.location.href = "../Home Page/index.html";
    }
}

function LoginPage() {
    // Function to switch to login page
    document.getElementById('container').classList.remove('right-panel-active');
}
