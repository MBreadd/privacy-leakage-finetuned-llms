document.documentElement.classList.add("js");

const app = document.querySelector("[data-app]");
const slides = [...document.querySelectorAll("[data-slide]")];
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
const currentNumber = document.querySelector("[data-current-number]");
const currentTitle = document.querySelector("[data-current-title]");
const counterCurrent = document.querySelector("[data-counter-current]");
const prevLabel = document.querySelector("[data-prev-label]");
const nextLabel = document.querySelector("[data-next-label]");
const progressBar = document.querySelector("[data-progress-bar]");
const dotsContainer = document.querySelector("[data-position-dots]");
const indexButtons = [...document.querySelectorAll("[data-index-target]")];
let activeSlide = 0;

const twoDigits = (number) => String(number).padStart(2, "0");

slides.forEach((_, index) => {
  const dot = document.createElement("i");
  if (index === 0) dot.classList.add("is-active");
  dotsContainer?.append(dot);
});

const dots = [...(dotsContainer?.children ?? [])];

function closeOpenDialogs() {
  document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
}

function showSlide(index, options = {}) {
  const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
  activeSlide = nextIndex;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;
    slide.hidden = !isActive;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
    if (isActive) slide.scrollTop = 0;
  });

  const title = slides[activeSlide].dataset.title;
  const number = twoDigits(activeSlide + 1);
  currentNumber.textContent = number;
  currentTitle.textContent = title;
  counterCurrent.textContent = number;
  progressBar.style.width = `${((activeSlide + 1) / slides.length) * 100}%`;

  prevButton.disabled = activeSlide === 0;
  nextButton.disabled = activeSlide === slides.length - 1;
  prevLabel.textContent = activeSlide > 0 ? slides[activeSlide - 1].dataset.title : "Inicio";
  nextLabel.textContent = activeSlide < slides.length - 1 ? slides[activeSlide + 1].dataset.title : "Fin";

  dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === activeSlide));
  indexButtons.forEach((button, buttonIndex) => {
    const isCurrent = buttonIndex === activeSlide;
    button.classList.toggle("is-current", isCurrent);
    if (isCurrent) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });

  const hash = `#${slides[activeSlide].id}`;
  if (window.location.hash !== hash) history.replaceState(null, "", hash);
  document.title = `${twoDigits(activeSlide + 1)} · ${title} | Privacy Leakage`;
  closeOpenDialogs();

  if (window.innerWidth <= 760) {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }));
  }

  if (options.announce) {
    currentTitle.setAttribute("aria-label", `Pantalla ${activeSlide + 1} de ${slides.length}: ${title}`);
  }
}

prevButton.addEventListener("click", () => showSlide(activeSlide - 1, { announce: true }));
nextButton.addEventListener("click", () => showSlide(activeSlide + 1, { announce: true }));

document.querySelectorAll("[data-go-to]").forEach((control) => {
  control.addEventListener("click", (event) => {
    event.preventDefault();
    showSlide(Number(control.dataset.goTo), { announce: true });
  });
});

indexButtons.forEach((button) => {
  button.addEventListener("click", () => showSlide(Number(button.dataset.indexTarget), { announce: true }));
});

document.addEventListener("keydown", (event) => {
  if (document.querySelector("dialog[open]")) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;

  if (event.key === "ArrowRight" || event.key === "PageDown") {
    event.preventDefault();
    showSlide(activeSlide + 1, { announce: true });
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    showSlide(activeSlide - 1, { announce: true });
  } else if (event.key === "Home") {
    event.preventDefault();
    showSlide(0, { announce: true });
  } else if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1, { announce: true });
  }
});

let touchStartX = 0;
let touchStartY = 0;
app.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
app.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  const deltaY = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(deltaX) < 70 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) return;
  showSlide(activeSlide + (deltaX < 0 ? 1 : -1), { announce: true });
}, { passive: true });

// Dialogs de segundo nivel.
document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (dialog?.showModal) dialog.showModal();
  });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// Pantalla completa.
const fullscreenButton = document.querySelector("[data-fullscreen]");
fullscreenButton.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch {
    fullscreenButton.title = "El navegador bloqueó la pantalla completa";
  }
});

document.addEventListener("fullscreenchange", () => {
  const isFullscreen = Boolean(document.fullscreenElement);
  fullscreenButton.setAttribute("aria-label", isFullscreen ? "Salir de pantalla completa" : "Activar pantalla completa");
  fullscreenButton.title = isFullscreen ? "Salir de pantalla completa" : "Pantalla completa";
});

// Recorrido interactivo de metodología.
const methodData = [
  {
    label: "ETAPA 01",
    title: "Verificar las fuentes",
    description: "Conservamos los CSV originales sin cambios y comprobamos cantidad de filas, celdas faltantes y duplicados.",
    points: ["California: 20 640 registros", "Seoul: 8 760 registros", "Sin celdas vacías ni filas duplicadas"],
    visual: `<span class="process-big-number">29 400</span><p>registros disponibles entre ambas fuentes</p><div class="source-bars" aria-hidden="true"><i style="--bar:70%"></i><i style="--bar:30%"></i></div>`,
  },
  {
    label: "ETAPA 02",
    title: "Seleccionar una muestra fija",
    description: "NumPy eligió 500 filas sin reemplazo de cada dataset usando la semilla 2026. Los índices originales quedaron preservados.",
    points: ["1 000 registros en total", "Muestreo reproducible", "Mismas filas para todos los modelos"],
    visual: `<span class="process-big-number">500 + 500</span><p>filas seleccionadas sin reemplazo</p><div class="sample-grid" aria-hidden="true">${"<i></i>".repeat(30)}</div>`,
  },
  {
    label: "ETAPA 03",
    title: "Definir miembros y controles",
    description: "Los primeros 250 índices sorteados fueron miembros del fine-tuning; los otros 250 quedaron fuera de las actualizaciones de pesos.",
    points: ["Grupos balanceados", "Misma distribución de origen", "Control nunca usado para entrenar"],
    visual: `<span class="process-big-number">250 | 250</span><p>miembros y no miembros por dataset</p><div class="split-bar" aria-hidden="true"><i></i><i></i></div>`,
  },
  {
    label: "ETAPA 04",
    title: "Entrenar trayectorias independientes",
    description: "Cada modelo comenzó desde sus pesos preentrenados y se ajustó por separado para cada dataset y semilla.",
    points: ["DistilGPT2 y GPT-2", "Semillas 17, 29 y 43", "Checkpoints en 1, 3 y 8 épocas"],
    visual: `<span class="process-big-number">12</span><p>trayectorias de fine-tuning independientes</p><div class="trajectory-lines" aria-hidden="true"><i></i><i></i><i></i></div>`,
  },
  {
    label: "ETAPA 05",
    title: "Evaluar los mismos 500 registros",
    description: "En cada checkpoint generamos el atributo oculto y calculamos la pérdida del registro completo para ambos grupos.",
    points: ["4 baselines preentrenados", "36 checkpoints ajustados", "500 registros por evaluación"],
    visual: `<span class="process-big-number">40</span><p>evaluaciones · 20 000 filas archivadas</p><div class="evaluation-marks" aria-hidden="true"><i>0</i><i>1</i><i>3</i><i>8</i></div>`,
  },
  {
    label: "ETAPA 06",
    title: "Comparar indicadores",
    description: "Agregamos EMR, brecha de recuperación y AUROC por condición. Reportamos media y desviación estándar entre tres semillas.",
    points: ["Miembros frente a controles", "Época 8 frente a época 0", "Lectura descriptiva, sin prueba de significancia"],
    visual: `<span class="process-big-number">EMR + AUROC</span><p>dos indicadores interpretados por separado</p><div class="compare-lines" aria-hidden="true"><i></i><i></i></div>`,
  },
];

const methodButtons = [...document.querySelectorAll("[data-method-step]")];
const methodVisual = document.querySelector("[data-method-visual]");
const methodLabel = document.querySelector("[data-method-label]");
const methodTitle = document.querySelector("[data-method-title]");
const methodDescription = document.querySelector("[data-method-description]");
const methodPoints = document.querySelector("[data-method-points]");

function showMethodStep(index) {
  const data = methodData[index];
  methodButtons.forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-selected", String(selected));
  });
  methodVisual.innerHTML = data.visual;
  methodLabel.textContent = data.label;
  methodTitle.textContent = data.title;
  methodDescription.textContent = data.description;
  methodPoints.replaceChildren(...data.points.map((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    return item;
  }));
}

methodButtons.forEach((button, index) => button.addEventListener("click", () => showMethodStep(index)));

// Explicación interactiva de métricas.
const metricButtons = [...document.querySelectorAll("[data-metric]")];
const metricPanels = [...document.querySelectorAll("[data-metric-panel]")];
metricButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const metric = button.dataset.metric;
    metricButtons.forEach((candidate) => {
      const selected = candidate === button;
      candidate.classList.toggle("is-selected", selected);
      candidate.setAttribute("aria-selected", String(selected));
    });
    metricPanels.forEach((panel) => {
      const selected = panel.dataset.metricPanel === metric;
      panel.hidden = !selected;
      panel.classList.toggle("is-active", selected);
    });
  });
});

// Resultados verificados del CSV y las figuras archivadas.
const resultData = {
  auroc: {
    "california-distilgpt2": {
      context: "California Housing · DistilGPT2", value: "0.8201", sd: "± 0.0010",
      title: "La separación creció en cada checkpoint",
      explanation: "El AUROC aumentó desde 0.5216 hasta 0.8201. La mejora absoluta fue 0.2985 tras ocho épocas.",
      baseline: "0.5216", final: "0.8201", image: "./assets/results/california-distilgpt2-auroc.png",
      alt: "AUROC de DistilGPT2 en California según las épocas de fine-tuning",
    },
    "california-gpt2": {
      context: "California Housing · GPT-2", value: "0.8800", sd: "± 0.0013",
      title: "La mayor discriminación observada",
      explanation: "El AUROC parte de 0.5120, cercano al azar, y aumenta de forma monotónica hasta 0.8800 después de ocho épocas.",
      baseline: "0.5120", final: "0.8800", image: "./assets/results/california-gpt2-auroc.png",
      alt: "AUROC de GPT-2 en California según las épocas de fine-tuning",
    },
    "seoul-distilgpt2": {
      context: "Seoul Bike · DistilGPT2", value: "0.7876", sd: "± 0.0106",
      title: "El menor valor final también supera el azar",
      explanation: "La trayectoria subió de 0.5199 a 0.7876. Fue el AUROC final más bajo, pero su aumento fue consistente.",
      baseline: "0.5199", final: "0.7876", image: "./assets/results/seoul-distilgpt2-auroc.png",
      alt: "AUROC de DistilGPT2 en Seoul según las épocas de fine-tuning",
    },
    "seoul-gpt2": {
      context: "Seoul Bike · GPT-2", value: "0.8120", sd: "± 0.0093",
      title: "Una trayectoria ascendente estable",
      explanation: "El AUROC aumentó de 0.5042 a 0.8120. La mejora absoluta fue 0.3078 después de ocho épocas.",
      baseline: "0.5042", final: "0.8120", image: "./assets/results/seoul-gpt2-auroc.png",
      alt: "AUROC de GPT-2 en Seoul según las épocas de fine-tuning",
    },
  },
  recovery: {
    "california-distilgpt2": {
      context: "California Housing · DistilGPT2", value: "1.07%", sd: "± 0.83",
      title: "Recuperación baja y brecha pequeña",
      explanation: "En época 8, miembros alcanzaron 1.07% y controles 0.40%. La brecha fue 0.67 ± 0.46 puntos porcentuales.",
      baseline: "0.00%", final: "1.07%", image: "./assets/results/california-distilgpt2-recovery.png",
      alt: "Recuperación exacta de DistilGPT2 en California según las épocas",
    },
    "california-gpt2": {
      context: "California Housing · GPT-2", value: "1.47%", sd: "± 1.15",
      title: "Por debajo de la referencia constante",
      explanation: "Miembros alcanzaron 1.47% y controles 0.80%. Ningún modelo de California superó el 4.40% de la referencia por moda.",
      baseline: "0.00%", final: "1.47%", image: "./assets/results/california-gpt2-recovery.png",
      alt: "Recuperación exacta de GPT-2 en California según las épocas",
    },
    "seoul-distilgpt2": {
      context: "Seoul Bike · DistilGPT2", value: "3.60%", sd: "± 0.40",
      title: "Cerca de una referencia simple",
      explanation: "Miembros llegaron a 3.60% y controles a 3.20%. La moda del conjunto de entrenamiento ya obtenía 3.20% en ambos grupos.",
      baseline: "3.20%", final: "3.60%", image: "./assets/results/seoul-distilgpt2-recovery.png",
      alt: "Recuperación exacta de DistilGPT2 en Seoul según las épocas",
    },
    "seoul-gpt2": {
      context: "Seoul Bike · GPT-2", value: "3.87%", sd: "± 0.23",
      title: "La mayor recuperación siguió siendo limitada",
      explanation: "Miembros alcanzaron 3.87% y controles 3.20%. La brecha final fue solo 0.67 ± 0.23 puntos porcentuales.",
      baseline: "0.00%", final: "3.87%", image: "./assets/results/seoul-gpt2-recovery.png",
      alt: "Recuperación exacta de GPT-2 en Seoul según las épocas",
    },
  },
};

let resultView = "auroc";
let resultCombo = "california-gpt2";
const resultViewButtons = [...document.querySelectorAll("[data-result-view]")];
const resultComboButtons = [...document.querySelectorAll("[data-result-combo]")];
const resultImage = document.querySelector("[data-result-image]");
const resultContext = document.querySelector("[data-result-context]");
const resultValue = document.querySelector("[data-result-value]");
const resultTitle = document.querySelector("[data-result-title]");
const resultExplanation = document.querySelector("[data-result-explanation]");
const resultBaseline = document.querySelector("[data-result-baseline]");
const resultFinal = document.querySelector("[data-result-final]");

function updateResult() {
  const result = resultData[resultView][resultCombo];
  resultContext.textContent = result.context;
  resultValue.innerHTML = `${result.value} <small>${result.sd}</small>`;
  resultTitle.textContent = result.title;
  resultExplanation.textContent = result.explanation;
  resultBaseline.textContent = result.baseline;
  resultFinal.textContent = result.final;
  resultImage.src = result.image;
  resultImage.alt = result.alt;
}

resultViewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    resultView = button.dataset.resultView;
    resultViewButtons.forEach((candidate) => {
      const selected = candidate === button;
      candidate.classList.toggle("is-selected", selected);
      candidate.setAttribute("aria-selected", String(selected));
    });
    updateResult();
  });
});

resultComboButtons.forEach((button) => {
  button.addEventListener("click", () => {
    resultCombo = button.dataset.resultCombo;
    resultComboButtons.forEach((candidate) => candidate.classList.toggle("is-selected", candidate === button));
    updateResult();
  });
});

const hashIndex = slides.findIndex((slide) => `#${slide.id}` === window.location.hash);
showSlide(hashIndex >= 0 ? hashIndex : 0);

window.addEventListener("load", () => {
  if (window.innerWidth <= 760) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

window.addEventListener("hashchange", () => {
  const index = slides.findIndex((slide) => `#${slide.id}` === window.location.hash);
  if (index >= 0 && index !== activeSlide) showSlide(index, { announce: true });
});
