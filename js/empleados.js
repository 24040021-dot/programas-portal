function calcular() {
    let horas = parseFloat(document.getElementById("horas").value);
    let costo = parseFloat(document.getElementById("costo").value);

    if (isNaN(horas) || isNaN(costo)) {
        alert("Por favor ingresa valores válidos.");
        return;
    }

    // Horas normales (máximo 40 por semana)
    let horasNormales = Math.min(horas, 40);
    let horasExtras = horas > 40 ? horas - 40 : 0;

    // Subtotal = normales + extras (extras pagan doble)
    let subtotal = (horasNormales * costo) + (horasExtras * costo * 2);

    // Impuesto (10%)
    let ispt = subtotal * 0.10;

    // Monto final
    let monto = subtotal - ispt;

    // Mostrar en el formulario
    document.getElementById("horasNormales").value = horasNormales;
    document.getElementById("horasExtras").value = horasExtras;
    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("ispt").value = ispt.toFixed(2);
    document.getElementById("monto").value = monto.toFixed(2);
}
