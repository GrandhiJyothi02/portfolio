const form=document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const errors=document.querySelectorAll(".error");

errors.forEach(error=>error.innerHTML="");

let valid=true;

const name=document.getElementById("name");
const email=document.getElementById("email");
const subject=document.getElementById("subject");
const message=document.getElementById("message");

if(name.value.trim()==""){

errors[0].innerHTML="Name cannot be empty";
valid=false;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email.value)){

errors[1].innerHTML="Enter a valid Email";
valid=false;

}

if(subject.value.trim().length<5){

errors[2].innerHTML="Subject must contain at least 5 characters";
valid=false;

}

if(message.value.trim().length<20){

errors[3].innerHTML="Message must contain at least 20 characters";
valid=false;

}

if(valid){

alert("Message Sent Successfully");

form.reset();

}

});