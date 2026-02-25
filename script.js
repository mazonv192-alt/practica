document.addEventListener("DOMContentLoaded", function() {

    const btnLogin = document.getElementById("btnLogin");

    if (btnLogin) {
        btnLogin.addEventListener("click", function() {

            const pass = document.getElementById("password").value;
            const mensaje = document.getElementById("mensaje");

            if (pass === "gym2026") {
                window.location.href = "test.html";
            } else {
                mensaje.textContent = "Contraseña incorrecta. Intenta de nuevo.";
            }

        });
    }

    const btnTest = document.getElementById("btnTest");

    if (btnTest) {
        btnTest.addEventListener("click", function() {

            const q1 = document.getElementById("q1").value;
            const q2 = document.getElementById("q2").value;
            const q3 = document.getElementById("q3").value;
            const q4 = document.getElementById("q4").value;
            const q5 = document.getElementById("q5").value;

            let rutina = "";

            if (q1 === "cansado") {
                rutina = "Rutina ligera: 10 min de estiramientos y respiración.";
            } 
            else if (q1 === "energético" && q2 === "30 min" && q3 === "cardio") {
                rutina = "Cardio intenso: 4x30 seg burpees, saltos y rodillas altas.";
            } 
            else if (q4 === "sí" && q5 === "avanzado") {
                rutina = "Fuerza avanzada: press banca, sentadilla con peso y dominadas (4x12).";
            } 
            else {
                rutina = "Cuerpo libre: flexiones, sentadillas y planchas (3x15).";
            }

            localStorage.setItem("rutina", rutina);
            window.location.href = "rutina.html";

        });
    }
    const resultado = document.getElementById("resultado");

    if (resultado) {
        const rutinaGuardada = localStorage.getItem("rutina");

        if (!rutinaGuardada) {
            window.location.href = "index.html";
        } else {
            resultado.textContent = rutinaGuardada;
        }
    }

    const volver = document.getElementById("volver");

    if (volver) {
        volver.addEventListener("click", function() {
            localStorage.removeItem("rutina");
            window.location.href = "index.html";
        });
    }

});