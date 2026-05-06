let mensaje = "";
for (i = 0; i <= 15; i += 2) {
    mensaje = "";
    if (i % 3 === 0) {
        mensaje += "Fizz";
    }
    if (i % 5 === 0) {
        mensaje += "Buzz";
    }
    if (mensaje === "") {
        mensaje = i;
    }

    console.log(mensaje);
}