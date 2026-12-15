// Ejecutar en la portada local ya cargada (consola del navegador o page.evaluate).
// WebKit debe poder recorrer el rango varias veces sin agotar el historial.
(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const slider = document.querySelector("#rebate");
  if (!slider || !["localhost", "127.0.0.1"].includes(location.hostname)) {
    throw new Error("Abrí la portada local para probar el simulador.");
  }

  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  const initialLength = history.length;
  let lastURL = location.href;
  let changes = 0;
  for (let i = 0; i < 200; i++) {
    const discount = 30 - Math.abs(30 - (i % 60));
    setValue.call(slider, String(discount));
    slider.dispatchEvent(new Event("input", { bubbles: true }));
    await wait(20);
    if (!slider.isConnected) throw new Error(`El simulador desapareció en el cambio ${i + 1}.`);
    if (document.querySelector("#como output").textContent !== `${discount} %`) {
      throw new Error("El descuento dejó de actualizarse durante el arrastre.");
    }
    if (location.href !== lastURL) changes++;
    lastURL = location.href;
  }

  await wait(800);
  const result = document.querySelector("#como .outcome");
  if (!result?.textContent.includes("Cambio frenado") || !result.textContent.includes("$ 81")) {
    throw new Error("La simulación al 19 % debe frenar el precio de $ 81.");
  }
  if (changes > 2 || history.length !== initialLength) {
    throw new Error(`El arrastre modificó la URL ${changes} veces durante el gesto.`);
  }
  if (new URL(location.href).searchParams.get("descuento") !== "19" || location.hash !== "#como") {
    throw new Error("Falta el último descuento en el enlace.");
  }
  return "OK · 200 cambios de descuento, resultado y enlace final";
})();
