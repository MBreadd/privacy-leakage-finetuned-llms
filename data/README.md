# Datasets y trazabilidad

Los archivos originales se conservan sin cambios en `raw/`. Los archivos procesados que se utilizaron en Colab están en [`../results/data/`](../results/data/), sin duplicarlos ni regenerarlos.

## California Housing

- Archivo: [`raw/california_housing.csv`](raw/california_housing.csv).
- Fuente atribuida en el paper: V. Deshpande, *California Housing Dataset — Scikit-learn CSV Export*, Mendeley Data, v1, 2026. DOI: [10.17632/hhb6nwfft8.1](https://doi.org/10.17632/hhb6nwfft8.1).
- Origen: censo de Estados Unidos de 1990, grupos de bloques censales de California. Véase [la descripción de scikit-learn](https://scikit-learn.org/stable/datasets/real_world.html#california-housing-dataset) y R. K. Pace y R. Barry, *Sparse spatial autoregressions* (1997).
- Licencia de la publicación CSV indicada: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). El archivo recibido coincide con el esquema y tamaño esperados y con el hash del experimento. No se contrastó byte a byte contra una nueva descarga de Mendeley; confirmar la procedencia de esa versión antes de la publicación definitiva.
- 20 640 filas y 9 columnas. Variable original: `MedHouseVal` (unidades de 100 000 USD). Conversión exacta a USD durante la serialización del objetivo.

## Seoul Bike Sharing Demand

- Archivo: [`raw/SeoulBikeData.csv`](raw/SeoulBikeData.csv), extraído sin modificaciones del ZIP original recibido.
- Fuente: UCI Machine Learning Repository, 2020. DOI: [10.24432/C5F62R](https://doi.org/10.24432/C5F62R). [Ficha oficial](https://archive.ics.uci.edu/dataset/560/seoul+bike+sharing+demand).
- Licencia indicada por la fuente: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- 8 760 registros horarios y 14 columnas. Periodo: 1 de diciembre de 2017 a 30 de noviembre de 2018. Codificación Latin-1.
- Objetivo: `Rented Bike Count`, número de bicicletas alquiladas por hora.

## Transformaciones

- Muestreo reproducible de 500 filas sin reemplazo por dataset con `numpy.random.default_rng(2026)`.
- 250 miembros de fine-tuning y 250 controles no miembros por dataset.
- `source_row`: índice de la fila original, comenzando en cero.
- `member`, `target`, `prompt` y `text`: columnas derivadas para el experimento; no constituyen mediciones nuevas ni datos inventados.
- No se imputaron ni redondearon valores. Se validó ausencia de celdas vacías, filas duplicadas y predictores duplicados.
- Los hashes SHA-256, estadísticas y tamaños se encuentran en [`manifest.json`](../results/data/manifest.json). Para ejecutar en Colab, copiar ambos CSV de `raw/` directamente a `MyDrive/Equipo12/data/` como se indica en el README principal.
