# Blog Grafos — Proyecto de ejemplo

Pequeño blog técnico sobre la estructura de datos Grafos (Graphs). Cubre conceptos básicos, representaciones y algoritmos de recorrido (BFS y DFS).

Contenido principal:
- `index.html` — Página principal
- `posts/post1-introduccion.html` — Introducción: nodos, aristas, tipos
- `posts/post2-representacion.html` — Lista de adyacencia vs Matriz de adyacencia (con demo)
- `posts/post3-algoritmos.html` — BFS y DFS (explicación y demo)

Cómo ver el sitio localmente

1. Abre un terminal (PowerShell) en la carpeta `site`.
2. Sirve archivos estáticos (ejemplo usando Python 3):

```powershell
python -m http.server 8000
```

3. Abre en tu navegador: http://localhost:8000

Publicar en GitHub Pages (resumen)

1. Inicializa repo si aún no lo has hecho:

```powershell
git init
git add .
git commit -m "Initial blog grafos"
```

2. Crea un repositorio en GitHub (por ejemplo `blog-grafos`) y añade el remoto:

```powershell
git remote add origin https://github.com/tu-usuario/blog-grafos.git
git push -u origin main
```

3. En la configuración del repo en GitHub (Settings > Pages), puedes seleccionar la rama `main` y la carpeta `/` o `/site` según tu organización para publicar el sitio con GitHub Pages. Otra opción es usar la rama `gh-pages` y publicar allí.

Consejos finales

- Personaliza los estilos en `css/style.css` y el comportamiento en `js/main.js`.
- Puedes convertir esto en un proyecto más avanzado (templating, SSG) cuando lo desees.

---
Hecho con fines académicos: un punto de partida para practicar HTML/CSS/JS y Git/GitHub.
