function checkPassword() {

    let password = document.getElementById("password").value;

    let strength = 0;
    let suggestion = "";

    if(password.length >= 8){
        strength++;
    } else {
        suggestion += "Use at least 8 characters. ";
    }

    if(/[A-Z]/.test(password)){
        strength++;
    } else {
        suggestion += "Add uppercase letter. ";
    }

    if(/[0-9]/.test(password)){
        strength++;
    } else {
        suggestion += "Add numbers. ";
    }

    if(/[!@#$%^&*]/.test(password)){
        strength++;
    } else {
        suggestion += "Add special character. ";
    }

    let result = document.getElementById("result");

    if(strength <= 1){
        result.innerHTML = "Weak Password";
        result.style.color = "red";
    }
    else if(strength <= 3){
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
    }
    else{
        result.innerHTML = "Strong Password";
        result.style.color = "green";
    }

    document.getElementById("suggestion").innerHTML = suggestion;
}
