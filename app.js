function copiarTexto(idElemento) {
  const elemento = document.getElementById(idElemento);
  if (!elemento) return;

  const texto = elemento.textContent.trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-validacion");
  const cajaMensaje = document.getElementById("mensaje-validacion");

  if (!formulario || !cajaMensaje) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const sku = document.getElementById("codigo-sku").value.trim();
    const correo = document.getElementById("correo-responsable").value.trim();
    const tipoPrueba = document.getElementById("tipo-prueba").value.trim();
    const descripcion = document.getElementById("descripcion-hallazgo").value.trim();

    const errores = [];

    if (!sku) {
      errores.push("Ingresa el código SKU o documento.");
    }

    if (!correo) {
      errores.push("Ingresa el correo del responsable.");
    } else if (!correo.includes("@") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      errores.push("El correo debe incluir '@' y un dominio válido (ejemplo: usuario@empresa.com).");
    }

    if (!tipoPrueba) {
      errores.push("Selecciona el tipo de verificación.");
    }

    if (!descripcion) {
      errores.push("Completa la descripción del caso o depuración.");
    }

    cajaMensaje.classList.remove("error", "exito");

    if (errores.length > 0) {
      cajaMensaje.classList.add("error");
      cajaMensaje.innerHTML = "<strong>Revisa los siguientes campos:</strong><ul>" +
        errores.map((err) => `<li>${err}</li>`).join("") +
        "</ul>";
      return;
    }

    cajaMensaje.classList.add("exito");
    cajaMensaje.innerHTML =
      `<strong>Validación correcta:</strong> caso <code>${sku}</code> registrado para <code>${correo}</code> (${tipoPrueba}).`;
    formulario.reset();
  });
});