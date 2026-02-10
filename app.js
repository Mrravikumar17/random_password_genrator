const genBtn = document.querySelector(".btn");
const input = document.getElementById("input");
const copy = document.querySelector(".fa-copy");
const alertContainer = document.querySelector(".alert-container");

let genratedPass = "";



copy.addEventListener("click", ()=>{
    copyPassword();
    if(genratedPass != "") {
        alertContainer.classList.remove("active");
    } else {
        alert("genarate password before copy ");
    }   
    setTimeout( ()=> {
        alertContainer.classList.add("active");
    },4000);
})





genBtn.addEventListener("click", () => {
    createPassword();
});

function createPassword() {

    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}|;:\'",.<>?/`~';
    const passwordLenth = 14
    let password = "";

    for(let i = 0; i < passwordLenth; i++) {
    let randomPassword = Math.floor(Math.random() * chars.length );
    password += chars.substring(randomPassword , randomPassword + 1);
    }
    genratedPass = password
input.value = password;
alertContainer.innerText = `${password} copied!!`;
    
}

function copyPassword() {
    input.select();
    input.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(input.value);
}
