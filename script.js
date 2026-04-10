function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let msg = document.getElementById("login-msg");

    if (user === "admin" && pass === "1234") {
        msg.innerHTML = "✅ Verificado...";
        
        setTimeout(() => {
            document.getElementById("login-container").classList.add("hidden");
            document.getElementById("app").classList.remove("hidden");
        }, 1000);

    } else {
        msg.innerHTML = "❌ Datos incorrectos";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function guardarPerfil() {
    let nombre = document.getElementById("nombre").value;
    let apodo = document.getElementById("apodo").value;

    alert("Perfil guardado:\nNombre: " + nombre + "\nApodo: " + apodo);
}

document.getElementById("foto").addEventListener("change", function(event) {
    let reader = new FileReader();

    reader.onload = function() {
        document.getElementById("preview").src = reader.result;
    }

    reader.readAsDataURL(event.target.files[0]);
});