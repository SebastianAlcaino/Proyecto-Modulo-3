let operacion = prompt("Ingrese la operación a realizar (suma, resta, multiplicacion, division, potencia, area circulo, historial):");
let resultado = 0;
let historial = [];
const Pi = Math.PI;




    while (operacion !== "salir") {


        if(operacion !== "historial"){

             // Pedir al usuario que ingrese dos números
            let numero1 = prompt("Ingrese el primer número:");
            let numero2 = prompt("Ingrese el segundo número:");

            // Convertir los valores ingresados a números
            numero1 = parseFloat(numero1);
            numero2 = parseFloat(numero2);

            // Verificar si los valores ingresados son números válidos
            if (isNaN(numero1) || isNaN(numero2)) {
                console.log("Por favor, ingrese valores numéricos válidos.");
                alert("Por favor, ingrese valores numéricos válidos.");
                break;
            }

            switch (operacion) {

                case "suma":
                    resultado = sumar(numero1, numero2);
                    console.log(resultado);
                    alert("El resultado de la suma es: " + resultado);
                    guardarHistorial(operacion, numero1, numero2, resultado);
                    break;

                case "resta":
                    resultado = restar(numero1, numero2);
                    console.log(resultado);
                    alert("El resultado de la resta es: " + resultado);
                    guardarHistorial(operacion, numero1, numero2, resultado);
                    break;

                case "multiplicacion":
                    resultado = multiplicar(numero1, numero2);
                    console.log(resultado);
                    alert("El resultado de la multiplicación es: " + resultado);
                    guardarHistorial(operacion, numero1, numero2, resultado);
                    break;

                case "division":
                    resultado = dividir(numero1, numero2);
                    console.log(resultado);
                    alert("El resultado de la división es: " + resultado);
                    guardarHistorial(operacion, numero1, numero2, resultado);
                    break;

                case "potencia":
                    resultado = potenciar(numero1, numero2);
                    console.log(resultado);
                    alert("El resultado de la potencia es: " + resultado);
                    guardarHistorial(operacion, numero1, numero2, resultado);
                    break;

                case "area circulo":
                    resultado = areaCirculo(numero1);
                    alert("El área del círculo es: " + resultado);
                    console.log(resultado);
                    guardarHistorial(operacion, numero1, "", resultado);
                    break;

                default:
                console.log("Operación no válida. Por favor, ingrese una operación válida.");
                alert("Operación no válida. Por favor, ingrese una operación válida.");
                break;

            }
        }else{
            if (historial.length === 0) {
                console.log("No hay operaciones en el historial.");
                alert("No hay operaciones en el historial.");
            } else {
                historial.forEach(function(item) {
                    if (item.operacion !== "area circulo") {
                        console.log(
                    item.operacion,
                    item.numero1,
                    item.numero2,
                    "=",
                    item.resultado
                    );
                    alert(
                    item.operacion +
                    " de " +
                    item.numero1 +
                    " y " +
                    item.numero2 +
                    " = " +
                    item.resultado +
                    "\nFecha: " +
                    item.fecha().toLocaleString()
                    );
                    }else{
                        console.log("Área del círculo con radio " + item.radio + ": " + item.resultado);
                        alert("Área del círculo con radio " + item.numero1 + ": " + item.resultado);
                    }

                    
                });
            }
        }

        operacion = prompt(
        "Ingrese otra operación (suma, resta, multiplicacion, division, potencia, area circulo, historial) o 'salir'");
    }

    


// Funciones para realizar las operaciones matemáticas
function sumar(num1, num2) {
    return num1 + num2;
}

function restar(num1, num2) {
    return num1 - num2;
}

function multiplicar(num1, num2) {
    return num1 * num2;
}

function dividir(num1, num2) {
    if (num2 === 0) {
        return "Error: No se puede dividir por cero.";
    }
    return num1 / num2;
}

function potenciar(base, exponente) {
    let resultado = 1;

    for (let i = 0; i < exponente; i++) {
        resultado = multiplicar(resultado, base);
    }

    return resultado;
}

function areaCirculo(radio) {
    return Pi * radio * radio;
}

function guardarHistorial(operacion, numero1, numero2, resultado) {
    historial.push({
        operacion,
        numero1,
        numero2,
        resultado,
        fecha(){
            return new Date();
        }
    });
}
