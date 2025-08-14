function showAlertSuccess() {
    document.getElementById("alert-success").classList.add("show");
};

function showAlertError() {
    document.getElementById("alert-danger").classList.add("show");
};

function mismapas(pass1, pass2){
    if (validarlargo(pass1.length) && validarlargo(pass2.length)){
        if (pass1 == pass2){
            return true;
        }
    }
    return false
};

function validarlargo (largo){
    if (largo < 8){
        return false;
    }
    return true
};

function validarUser(nom, ape, ema){
    if (nom.length != 0 && ape.length != 0 && ema.length !=0){
        return true;
    }
    return false
}

let bot = document.getElementById('terminos');
function validarboton(bot){
    if (bot.checked){
        return true;
    }
    return false
};

let boton = document.getElementById('regBtn');
boton.addEventListener('click', ()=>{
    let nombre = document.getElementById('nombre').value;
    let apellido = document.getElementById('apellido').value;
    let email = document.getElementById('email').value;
    let pas1 = document.getElementById('password1').value;
    let pas2 = document.getElementById('password2').value;
    if (mismapas(pas1, pas2) && validarboton(bot) && validarUser(nombre, apellido, email)){
        showAlertSuccess();
    } else {
        showAlertError();
    }
});

