# Sitio web del paper

Landing page estática en español para presentar la investigación, su metodología y sus resultados principales.

## Vista local

Desde la raíz del repositorio:

```bash
python -m http.server 8000 --directory web/public
```

Abra `http://localhost:8000` en el navegador.

## Despliegue en Vercel

1. Importe el repositorio `MBreadd/privacy-leakage-finetuned-llms`.
2. Configure **Root Directory** como `web`.
3. Seleccione **Framework Preset: Other**.
4. Deje **Build Command** e **Install Command** vacíos.
5. Configure **Output Directory** como `public`.
6. Despliegue la rama `main`.

La página no necesita Node.js, paquetes externos, variables de entorno ni servicios de backend.
