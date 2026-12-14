# Sitio web del paper

Experiencia estática guiada en español para presentar la investigación completa, desde la problemática hasta las conclusiones, sin depender de diapositivas externas.

## Controles

- Use los botones **Anterior** y **Siguiente** o las flechas `←` y `→` del teclado.
- Abra **Índice** para ir directamente a cualquiera de las 11 pantallas.
- Active el botón de pantalla completa durante una exposición.
- En dispositivos móviles, deslice horizontalmente o utilice los controles inferiores.
- Los botones **Ver detalles** abren parámetros, referencias y tablas sin interrumpir el recorrido principal.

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
