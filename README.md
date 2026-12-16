
# Iris Invitations

Repositorio centralizado para el alojamiento y publicación
de invitaciones digitales de Iris Invitation.

## Descripción

Este proyecto utiliza Cloudflare Pages para alojar múltiples
invitaciones digitales dentro de un único proyecto.

Cada invitación dispone de una URL independiente y sus propios
recursos, como imágenes, música, estilos y scripts.

## Tecnologías

- HTML5
- CSS3 / Tailwind CSS
- JavaScript
- Cloudflare Pages
- Git y GitHub

## Estructura del proyecto

```text
iris-invitations/
│
├── index.html
├── 404.html
│
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── fonts/
│   └── icons/
│
├── invitaciones/
│   ├── boda-ana-luis/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── script.js
│   │   ├── images/
│   │   └── music/
│   │
│   ├── cumpleanos-maria/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── script.js
│   │   └── images/
│   │
│   └── graduacion-jose/
│       └── ...
│
└── README.md
```

> Nota: la carpeta `invitaciones/` representa la organización
> del código fuente. Durante la publicación, las invitaciones
> deben copiarse o generarse en la raíz del directorio de salida
> para obtener URLs como `/boda-ana-luis/`.

## URLs

Cada invitación tendrá una dirección independiente.

Ejemplos:

- `/boda-ana-luis/`
- `/cumpleanos-maria/`
- `/graduacion-jose/`

## Recursos compartidos

La carpeta `assets/` almacena recursos reutilizables:

- Tipografías.
- Iconos.
- Imágenes generales.
- Estilos compartidos.
- Funciones JavaScript comunes.

## Recursos individuales

Cada invitación mantiene sus propios recursos:

- Fotografías.
- Música.
- Estilos personalizados.
- Scripts específicos.
- Contenido del evento.

## Publicación

El proyecto se despliega mediante Cloudflare Pages
con integración a un repositorio de GitHub.

Cada actualización enviada al repositorio puede generar
una nueva publicación.

## Convenciones

- Utilizar nombres de carpetas en minúsculas.
- Separar palabras con guiones.
- Evitar espacios y caracteres especiales.
- Mantener identificadores únicos para cada invitación.
- No duplicar recursos compartidos innecesariamente.
- Optimizar imágenes y archivos multimedia.

## Estado del proyecto

En desarrollo.

---

**Iris Invitation**
