# Resultados originales de Google Colab

Esta carpeta conserva los archivos del ZIP de resultados entregado por el equipo, sin modificar sus valores ni su organización interna. Solo se añadió este README.

## Contenido

- `run_status.csv`: estado y ruta relativa de las cuatro combinaciones completadas.
- `summary_all_completed.csv`: 96 filas de resumen, agrupadas por modelo, dataset, época y métrica. `mean` y `sd` se expresan como proporciones para EMR y como unidades de AUROC para MIA. Multiplicar por 100 para mostrar porcentajes y puntos porcentuales de EMR. La época 0 tiene una sola evaluación y no tiene desviación estándar.
- `data/manifest.json`: procedencia, hashes y estadísticas de los datos usados.
- `data/samples/`: muestras exactas, con la etiqueta de pertenencia y las representaciones textuales.
- `data/frequency_baseline.csv`: referencia de recuperación por valor más frecuente del grupo de entrenamiento.

Cada una de las cuatro carpetas de combinación contiene:

| Archivo | Contenido |
|---|---|
| `environment.json` | Modelo, revisión, parámetros, GPU, versiones y estado |
| `metrics.csv` | Métricas por evaluación y semilla |
| `record_metrics.csv` | 5 000 filas de evaluación, pérdidas y predicciones por combinación |
| `summary.csv` | Agregados por época y métrica |
| `train_log.csv` | Pérdida media por época de entrenamiento |
| `fig_auroc.*`, `fig_recovery.*`, `fig_gap.*` | Figuras exportadas en PNG y PDF |

Las cuatro combinaciones contienen 20 000 filas de evaluación en conjunto, correspondientes a 1 000 registros de origen evaluados repetidamente. No se almacenaron checkpoints de pesos ni se volvió a ejecutar el entrenamiento al preparar este repositorio.
