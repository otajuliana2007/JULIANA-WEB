document.getElementById("myForm").addEventListener("submit", function(event){
    event.preventDefault();

    var name = document.getElementById("username");
    var email = document.getElementById("email");
    var phone = document.getElementById("phoneNo");
    var message = document.getElementById("message");

    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var phoneError = document.getElementById("phoneError");
    var messageError = document.getElementById("messageError");

    var nameRule = /^[A-Za-z\s]+$/;
    var emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phoneRule = /^0[1-9]\d\d{8}$/;

    name.style.border = "1px solid deepskyblue";
    email.style.border = "1px solid deepskyblue";
    phone.style.border = "1px solid deepskyblue";
    message.style.border = "1px solid deepskyblue";

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    if (name.value.trim() === "") {
        name.style.border = "1px solid red";
        nameError.textContent = "Please enter your name";
        return;
    }

    if (!nameRule.test(name.value.trim())) {
        name.style.border = "1px solid red";
        nameError.textContent = "Name should contain letters only";
        return;
    }

    if (email.value.trim() === "") {
        email.style.border = "1px solid red";
        emailError.textContent = "Please enter your email";
        return;
    }

    if (!emailRule.test(email.value.trim())) {
        email.style.border = "1px solid red";
        emailError.textContent = "Please enter a valid email like you@gmail.com";
        return;
    }

    if (phone.value.trim() === "") {
        phone.style.border = "1px solid red";
        phoneError.textContent = "Please enter your phone number";
        return;
    }

    if (!phoneRule.test(phone.value.trim())) {
        phone.style.border = "1px solid red";
        phoneError.textContent = "Please enter a valid Phone Number";
        return;
    }


    if (message.value.trim().length < 5) {
        message.style.border = "1px solid red";
        messageError.textContent = "Message must be at least 5 characters. Enter a valid Message";
        return;
    }

    alert("Message sent successfully!");
    this.reset();
});