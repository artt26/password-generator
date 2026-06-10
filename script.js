function generatePassword(){
    const length = Number(document.getElementById("length").value);
    const includeLowercase = document.getElementById("includeLowercase").checked;
    const includeUppercase = document.getElementById("includeUppercase").checked;
    const includeNumbers = document.getElementById("includeNumbers").checked;
    const includeSymbols = document.getElementById("includeSymbols").checked;
    const result = document.getElementById("result");
    const keyword = document.getElementById("keyword").value;

    let allowed = "";
    let password = "" + keyword;

    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=";

    allowed += includeLowercase ? lowerChars : "";
    allowed += includeUppercase ? upperChars : "";
    allowed += includeNumbers ? numbers : "";
    allowed += includeSymbols ? symbols : "";

    if(allowed.length === 0){
        result.classList.remove("password");
        result.textContent = "Select at least 1 set of characters";
        return;
    }

    if(length <= 0){
        result.classList.remove("password");
        result.textContent = "You must choose at least 1 random character";
        return;
    }
    
    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowed.length);
        password += allowed[randomIndex];
    }
    
    result.classList.add("password");
    result.textContent = `Your password is: ${password}`;

}