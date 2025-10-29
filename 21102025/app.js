function generarQR() {
    const v1 = document.getElementById('input1').value.trim();
    const v2 = document.getElementById('input2').value.trim();
    const v3 = document.getElementById('input3').value.trim();
    const v4 = document.getElementById('input4').value.trim();

    const datosQR = `${v1} ${v2} ${v3} ${v4}`.trim();

    if (!datosQR) {
        alert("Escribe algún dato para crear el código QR.");
        return;
    }

    const urlQR = `https://api.qrserver.com/v1/create-qr-code/?size=350x200&data=${encodeURIComponent(datosQR)}`;

    const imagenQR = document.createElement('img');
    imagenQR.src = urlQR;
    imagenQR.alt = 'Código QR generado';
    imagenQR.className = 'qr-code';

    const contenedor = document.getElementById('qr-code');
    contenedor.innerHTML = "";
    contenedor.appendChild(imagenQR);
}
