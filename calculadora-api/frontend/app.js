async function calcular() {

    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;
    const operacion = document.getElementById("operacion").value;

    const resultado = document.getElementById("resultado");

    if (num1 === "" || num2 === "") {
        resultado.innerHTML = "Campos vacíos";
        return;
    }

    try {

        const response = await fetch("http://localhost/calculadora-api/backend/api.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                num1,
                num2,
                operacion
            })
        });

        const data = await response.json();

        if (data.ok) {
            resultado.innerHTML = "Resultado: " + data.resultado;
        } else {
            resultado.innerHTML = "Error: " + data.error;
        }

    } catch (error) {
        resultado.innerHTML = "Error al conectar con la API";
    }
}