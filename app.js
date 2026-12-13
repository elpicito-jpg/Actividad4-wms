function copiarTexto(idElemento, boton = null) {
  const elemento = document.getElementById(idElemento);
  if (!elemento) return;

  const texto = elemento.textContent.trim();
  const mostrarCopiado = () => {
    if (!boton) return;
    const textoOriginal = boton.textContent;
    boton.textContent = "Copiado";
    setTimeout(() => {
      boton.textContent = textoOriginal;
    }, 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(mostrarCopiado).catch(() => {
      mostrarCopiado();
    });
  } else {
    mostrarCopiado();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-validacion");
  const cajaMensaje = document.getElementById("mensaje-validacion");

  if (formulario && cajaMensaje) {
    cajaMensaje.setAttribute("aria-live", "polite");

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const campoSku = document.getElementById("codigo-sku");
      const campoCorreo = document.getElementById("correo-responsable");
      const campoTipoPrueba = document.getElementById("tipo-prueba");
      const campoDescripcion = document.getElementById("descripcion-hallazgo");

      const sku = campoSku ? campoSku.value.trim() : "";
      const correo = campoCorreo ? campoCorreo.value.trim() : "";
      const tipoPrueba = campoTipoPrueba ? campoTipoPrueba.value.trim() : "";
      const descripcion = campoDescripcion ? campoDescripcion.value.trim() : "";

      const errores = [];
      let primerCampoConError = null;

      if (!sku) {
        errores.push("Ingresa el código SKU o documento (no puede quedar vacío ni solo con espacios).");
        if (!primerCampoConError) primerCampoConError = campoSku;
      }

      if (!correo) {
        errores.push("Ingresa el correo del responsable.");
        if (!primerCampoConError) primerCampoConError = campoCorreo;
      } else if (!correo.includes("@") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        errores.push("El correo debe incluir '@' y un dominio válido (ejemplo: usuario@empresa.com).");
        if (!primerCampoConError) primerCampoConError = campoCorreo;
      }

      if (!tipoPrueba) {
        errores.push("Selecciona el tipo de verificación.");
        if (!primerCampoConError) primerCampoConError = campoTipoPrueba;
      }

      if (!descripcion) {
        errores.push("Completa la descripción del caso o depuración (no puede quedar vacía ni solo con espacios).");
        if (!primerCampoConError) primerCampoConError = campoDescripcion;
      }

      cajaMensaje.classList.remove("error", "exito");

      if (errores.length > 0) {
        cajaMensaje.setAttribute("role", "alert");
        cajaMensaje.classList.add("error");
        cajaMensaje.innerHTML =
          "<strong>Revisa los siguientes campos:</strong><ul>" +
          errores.map((err) => `<li>${err}</li>`).join("") +
          "</ul>";
        if (primerCampoConError && typeof primerCampoConError.focus === "function") {
          primerCampoConError.focus();
        }
        return;
      }

      cajaMensaje.removeAttribute("role");
      cajaMensaje.classList.add("exito");
      cajaMensaje.innerHTML =
        `<strong>Validación correcta:</strong> caso <code>${sku}</code> registrado para <code>${correo}</code> (${tipoPrueba}).`;
      formulario.reset();
    });
  }

  const formSimulador = document.getElementById("form-simulador-corto");
  const cajaSimulador = document.getElementById("resultado-simulador");

  if (formSimulador && cajaSimulador) {
    cajaSimulador.setAttribute("aria-live", "polite");

    formSimulador.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const campoSkuSim = document.getElementById("sku-simulador");
      const campoDemanda = document.getElementById("demanda-ola");
      const campoStock = document.getElementById("stock-picking");

      const skuSim = campoSkuSim ? campoSkuSim.value.trim() : "";
      const demanda = campoDemanda ? Number(campoDemanda.value) : NaN;
      const stock = campoStock ? Number(campoStock.value) : NaN;

      const erroresSim = [];
      let focoError = null;

      if (!skuSim) {
        erroresSim.push("Ingresa el código SKU o referencia (no puede quedar vacío ni con espacios).");
        if (!focoError) focoError = campoSkuSim;
      }

      if (!Number.isInteger(demanda) || demanda <= 0) {
        erroresSim.push("Ingresa una demanda válida mayor a 0.");
        if (!focoError) focoError = campoDemanda;
      }

      if (!Number.isInteger(stock) || stock < 0) {
        erroresSim.push("Ingresa un stock en picking válido (0 o mayor).");
        if (!focoError) focoError = campoStock;
      }

      cajaSimulador.classList.remove("error", "exito");

      if (erroresSim.length > 0) {
        cajaSimulador.setAttribute("role", "alert");
        cajaSimulador.classList.add("error");
        cajaSimulador.innerHTML =
          "<strong>Revisa los datos del simulador:</strong><ul>" +
          erroresSim.map((err) => `<li>${err}</li>`).join("") +
          "</ul>";
        if (focoError && typeof focoError.focus === "function") {
          focoError.focus();
        }
        return;
      }

      cajaSimulador.removeAttribute("role");

      if (stock < demanda) {
        const faltante = demanda - stock;
        cajaSimulador.classList.add("error");
        cajaSimulador.innerHTML =
          `<strong>Corto detectado en <code>${skuSim}</code>:</strong> faltan <strong>${faltante}</strong> unidades en picking. Se requiere reabastecimiento antes de Pick &amp; Pass.`;
      } else {
        cajaSimulador.classList.add("exito");
        cajaSimulador.innerHTML =
          `<strong>Sin corto en <code>${skuSim}</code>:</strong> stock disponible (${stock}) cubre la demanda (${demanda}). Listo para surtido y Pick &amp; Pass.`;
      }
    });
  }
});
