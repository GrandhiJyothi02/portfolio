const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let valid = true;

    const fullname = document.getElementById("fullname");
    const rollno = document.getElementById("rollno");
    const email = document.getElementById("email");
    const mobile = document.getElementById("mobile");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const department = document.getElementById("department");
    const dob = document.getElementById("dob");
    const success = document.getElementById("successMessage");

    const errors = document.querySelectorAll(".error");
    errors.forEach(error => error.innerHTML = "");
    success.innerHTML = "";

    // Full Name
    if(fullname.value.trim()==""){
        showError(fullname,"Full Name is required");
        valid=false;
    }

    // Roll Number
    const rollPattern=/^[A-Za-z0-9]+$/;

    if(!rollPattern.test(rollno.value)){
        showError(rollno,"Roll Number must contain only letters and numbers");
        valid=false;
    }

    // Email
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        showError(email,"Enter a valid Email");
        valid=false;
    }

    // Mobile Number
    const mobilePattern=/^[0-9]{10}$/;

    if(!mobilePattern.test(mobile.value)){
        showError(mobile,"Enter exactly 10 digits");
        valid=false;
    }

    // Password
    if(password.value.length<8){
        showError(password,"Password must be at least 8 characters");
        valid=false;
    }

    // Confirm Password
    if(password.value!==confirmPassword.value){
        showError(confirmPassword,"Passwords do not match");
        valid=false;
    }

    // Gender
    const gender=document.querySelector('input[name="gender"]:checked');

    if(!gender){
        document.querySelectorAll(".error")[6].innerHTML="Select Gender";
        valid=false;
    }

    // Department
    if(department.value==""){
        showError(department,"Select Department");
        valid=false;
    }

    // Date of Birth
    if(dob.value==""){
        showError(dob,"Select Date of Birth");
        valid=false;
    }

    if(valid){
        success.innerHTML="Registration Successful!";
        success.className="success";
        form.reset();
    }

});

function showError(input,message){

    const error=input.parentElement.querySelector(".error");
    error.innerHTML=message;

}