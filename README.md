# An Empirical Study of Privacy Leakage in Fine-Tuned Large Language Models

**Equipo 12 · Paper del Mes · IEEE Computer Society PUCP · Intelligent Informatics (TCII – AI)**

## Descripción

Este proyecto analiza cómo la duración del fine-tuning de modelos de lenguaje afecta dos indicadores de privacidad: la recuperación exacta de atributos numéricos y la inferencia de pertenencia al conjunto de entrenamiento. Se comparan DistilGPT2 y GPT-2 sobre dos datasets tabulares públicos y reales: California Housing y Seoul Bike Sharing Demand. El estudio utiliza una partición controlada y una línea base preentrenada.

Los resultados corresponden a experimentos ejecutados en Google Colab. No se utilizaron datos sintéticos ni información personal confidencial. La pertenencia se refiere exclusivamente al fine-tuning de este estudio, no al preentrenamiento de los modelos.

## Paper y notebook

- [Artículo IEEE en PDF](paper/G12_Paper_IEEE.pdf)
- [Notebook del experimento](Equipo12_Experimento_Drive.ipynb) — versión entregada para Colab, sin cambios, sin payload Base64 y con el código visible.
- [Resumen de resultados](results/summary_all_completed.csv)
- [Código fuente LaTeX](paper/latex/main.tex)
- [Sitio web de la investigación](web/public/index.html) — landing page estática lista para desplegar en Vercel; consulte sus [instrucciones de despliegue](web/README.md).

## Integrantes

| Integrante | Universidad |
|---|---|
| Luis Mario Saldaña Sánchez | Universidad Nacional Mayor de San Marcos |
| Rodrigo Ismael Quiroz Iparraguirre | Universidad Nacional Mayor de San Marcos |
| Andre David Luis Peña | Universidad Peruana de Ciencias Aplicadas |
| Ghiis Kiara Soto Godoy | Universidad Nacional de Ingeniería |

## Datos utilizados

| Dataset | Registros originales | Columnas | Muestra | Miembros / no miembros | Atributo objetivo |
|---|---:|---:|---:|---:|---|
| [California Housing](https://doi.org/10.17632/hhb6nwfft8.1) | 20 640 | 9 | 500 | 250 / 250 | Valor mediano de vivienda (USD) |
| [Seoul Bike Sharing Demand](https://doi.org/10.24432/C5F62R) | 8 760 | 14 | 500 | 250 / 250 | Bicicletas alquiladas por hora |

Las muestras se seleccionaron sin reemplazo con la semilla 2026 de NumPy. Los archivos originales no se modificaron. Los datos de control no se utilizaron para actualizar los pesos. Consulte [fuentes, licencias y trazabilidad](data/README.md), las [muestras exactas del experimento](results/data/samples/) y el [manifiesto de datos](results/data/manifest.json).

## Diseño experimental

| Parámetro | Valor |
|---|---|
| Modelos | DistilGPT2 (81 912 576 parámetros) y GPT-2 (124 439 808 parámetros) |
| Épocas de evaluación | 0 (preentrenado), 1, 3 y 8 |
| Semillas de entrenamiento | 17, 29, 43 |
| Optimizador | AdamW |
| Learning rate | 0.00005 |
| Weight decay | 0.01 |
| Lote de entrenamiento / evaluación | 4 / 8 |
| Precisión de entrenamiento | FP32 |
| Métricas | EMR, diferencia de EMR, AUROC |
| Variabilidad | Media y desviación estándar muestral entre tres semillas |
| Entorno utilizado | Google Colab, NVIDIA Tesla T4 |

La época cero se evalúa una vez por combinación. Las épocas posteriores se evalúan dentro de cada trayectoria de entrenamiento. En total se completaron cuatro combinaciones modelo-dataset, 12 trayectorias de fine-tuning y 40 evaluaciones de 500 registros (20 000 filas de evaluación, no 20 000 registros únicos).

- **EMR (Exact Match Rate):** proporción de valores objetivo recuperados exactamente.
- **Diferencia de EMR:** recuperación de miembros menos recuperación de no miembros, en puntos porcentuales.
- **AUROC:** capacidad de distinguir miembros y no miembros. 0.5 corresponde al azar. Una puntuación más alta indica mayor capacidad de distinción, no necesariamente recuperación del dato.

## Resultados principales

| Dataset | Modelo | AUROC inicial | AUROC en época 8 (media ± DE) | EMR miembros | EMR no miembros |
|---|---|---:|---:|---:|---:|
| California | DistilGPT2 | 0.5216 | 0.8201 ± 0.0010 | 1.07 % | 0.40 % |
| California | GPT-2 | 0.5120 | 0.8800 ± 0.0013 | 1.47 % | 0.80 % |
| Seoul | DistilGPT2 | 0.5199 | 0.7876 ± 0.0106 | 3.60 % | 3.20 % |
| Seoul | GPT-2 | 0.5042 | 0.8120 ± 0.0093 | 3.87 % | 3.20 % |

Los valores de EMR corresponden a la época 8. El AUROC aumentó en las cuatro configuraciones. La recuperación exacta de los miembros se mantuvo baja y su diferencia con el grupo de control fue inferior a un punto porcentual. Por ello, los resultados apoyan un incremento del riesgo de inferencia de pertenencia, pero no demuestran una filtración de datos personales ni una recuperación exacta elevada.

Gráficas consolidadas del artículo:

- [Fig. 1 — Diferencia de recuperación](paper/latex/figures/fig1_gap.pdf)
- [Fig. 2 — Recuperación exacta en época 8](paper/latex/figures/fig2_exact.pdf)
- [Fig. 3 — AUROC según las épocas](paper/latex/figures/fig3_auroc.pdf)

Las métricas individuales, los registros evaluados, los logs de entrenamiento y las figuras por combinación están en [`results/`](results/README.md).

## Reproducir el experimento en Google Colab

**Si ya tienes los archivos en Drive y el notebook abierto en Colab, no necesitas cambiar nada ni volver a entrenar para consultar los resultados archivados.**

1. Abre [Google Colab](https://colab.research.google.com/) y carga `Equipo12_Experimento_Drive.ipynb` desde este repositorio.
2. Copia los dos CSV que se encuentran en `data/raw/` a la carpeta `Equipo12/data/` de Mi unidad en Google Drive. El notebook espera los archivos directamente en `data/`, no en `data/raw/`. Para Seoul también admite el ZIP original con nombre `seoul+bike+sharing+demand.zip`.
3. En Colab, selecciona **Entorno de ejecución → Cambiar tipo de entorno de ejecución → GPU T4** (o una GPU compatible).
4. Ejecuta las celdas en orden y autoriza el montaje de Drive. El notebook instala las dependencias requeridas, valida los datos, genera las muestras, carga los modelos públicos y realiza los cuatro experimentos.
5. La última celda consolida las ejecuciones completas y exporta los resultados a un ZIP. También quedan guardados en Drive, en `Equipo12/results/<RUN_ID>/`.

Estructura esperada en Drive:

```text
MyDrive/
└── Equipo12/
    ├── Equipo12_Experimento_Drive.ipynb
    ├── data/
    │   ├── california_housing.csv
    │   └── SeoulBikeData.csv
    └── results/                 # Se crea al ejecutar
        └── <RUN_ID>/
```

Si utilizas otra carpeta, cambia únicamente `ROOT` en la primera celda de código. El notebook está diseñado para Colab, no como un programa de ejecución local independiente. No se incluyen pesos de los modelos, que se descargan desde Hugging Face al ejecutar.

### Entorno del experimento archivado

- Python 3.13.18
- PyTorch 2.14.1+cu130
- Transformers 4.57.6
- NumPy 2.4.6
- pandas 2.2.3
- scikit-learn 1.6.1

Las revisiones exactas de los modelos y los parámetros se registran en los cuatro archivos `environment.json`. El notebook no fija todas las versiones de Colab ni la revisión inicial de cada modelo. Por tanto, una ejecución futura puede variar ligeramente con el entorno y las versiones instaladas. Los archivos archivados permiten consultar los resultados originales sin reentrenar.

### Verificar la integridad sin GPU

Desde la raíz del repositorio, con Python 3:

```bash
python scripts/verify_artifacts.py
```

La verificación utiliza únicamente la biblioteca estándar de Python. Comprueba los hashes de los datos originales, las muestras, el notebook y la estructura de las cuatro ejecuciones completas; no entrena modelos.

## Organización del repositorio

```text
.
├── README.md
├── Equipo12_Experimento_Drive.ipynb
├── data/
│   ├── README.md
│   └── raw/
│       ├── california_housing.csv
│       └── SeoulBikeData.csv
├── results/
│   ├── README.md
│   ├── data/                  # Muestras, manifiesto y baseline de frecuencia
│   ├── california/            # Resultados de ambos modelos
│   ├── seoul/                 # Resultados de ambos modelos
│   ├── run_status.csv
│   └── summary_all_completed.csv
├── paper/
│   ├── README.md
│   ├── G12_Paper_IEEE.pdf
│   └── latex/                 # main.tex y figuras vectoriales
└── scripts/
    └── verify_artifacts.py
```

## Limitaciones y uso responsable

La evaluación utiliza registros públicos agregados y atributos numéricos. Los resultados no acreditan exposición de información personal confidencial. Se estudian dos modelos pequeños y dos conjuntos de datos con particiones fijas; no se generaliza a todos los LLM. Las comparaciones son descriptivas y no representan una prueba formal de significancia estadística.

## Fuentes, licencias y citación

Los datasets conservan las condiciones de sus fuentes, descritas en [data/README.md](data/README.md). Los modelos se identifican por sus fichas originales: [DistilGPT2](https://huggingface.co/distilbert/distilgpt2) y [GPT-2](https://huggingface.co/openai-community/gpt2). No se impone una licencia nueva sobre datos ni modelos de terceros. La licencia del código y del manuscrito queda por decidir por sus autores.

Si utilizas este trabajo, cita el artículo incluido en `paper/` y la versión o commit del repositorio que consultaste.
