# Atenas Accounts

Panel de operaciones de Atenas Style Shop. Reúne ventas, compras, inventario, caja, cotizaciones, gastos y seguimiento de contenido.

## Vista previa

![Tablero de ventas, inventario, caja y cotizaciones de Atenas Accounts](vista-real.png)

Captura de la interfaz en ejecución con datos de demostración.

## Arquitectura

```mermaid
flowchart LR
    UI[Panel web] --> Auth[Supabase Auth]
    UI --> DB[(Supabase PostgreSQL)]
    UI --> API[Función de imágenes en Vercel]
    API --> Auth
    API --> GitHub[Repositorio de imágenes]
```

## Funcionalidades

- Gestiona catálogo, inventario, compras y ventas.
- Lleva caja, gastos y saldos pendientes.
- Mantiene clientes, proveedores y cotizaciones.
- Registra publicaciones y métricas de contenido.
- Adjunta fotos a productos, proveedores y cotizaciones.

## Arquitectura y datos

La interfaz vive en [frontend/index.html](frontend/index.html) y usa Supabase desde el navegador. La [función de imágenes](frontend/api/subir-imagen.js) valida la sesión en Supabase y guarda el archivo en GitHub con una credencial del servidor.

Las migraciones SQL abarcan funciones concretas. El ejemplo muestra dos relaciones declaradas por esas migraciones.

```mermaid
erDiagram
    AUTH_USER ||--o{ CONTENIDO_PUBLICACIONES : registra
    INVERSIONISTAS ||--o{ INVERSIONES_MOVIMIENTOS : tiene
```

## Tecnologías y requisitos

HTML, CSS, JavaScript, Supabase y funciones Node.js en Vercel. Para una vista local usa Python 3 y un navegador. Para probar los flujos con datos necesitas una instancia de Supabase de pruebas con usuarios y esquema base disponibles. Las migraciones incluidas son parciales.

## Arranque local

1. Apunta [supabase-config.js](frontend/assets/js/supabase-config.js) a la instancia de pruebas y usa su clave pública.
2. Revisa las migraciones pertinentes para el esquema de esa instancia.
3. Desde la raíz ejecuta:

```bash
python3 -m http.server 8000 --directory frontend
```

Abre http://localhost:8000. El servidor estático sirve el panel. Ejecuta o despliega la función Node.js por separado para probar la subida de imágenes.

| Variable de la función | Uso |
| --- | --- |
| `SUPABASE_URL` | Proyecto donde se verifica la sesión. |
| `SUPABASE_ANON_KEY` | Clave pública de ese proyecto. |
| `GITHUB_IMAGE_TOKEN` | Token del servidor con permiso de escritura para el repositorio de imágenes. |

El proyecto sirve archivos estáticos y carece de scripts npm en esta versión.

## API de imágenes

| Método | Ruta | Acceso | Respuesta |
| --- | --- | --- | --- |
| POST | `/api/subir-imagen.js` | `Authorization: Bearer <access_token>` de Supabase | HTTP 201 con `url` de la imagen. |

El JSON contiene `prefijo` (`producto`, `proveedor` o `cotizacion`), `extension` sin punto y `contenido` como Base64 puro. La función limita el contenido codificado a 4 MiB. Devuelve HTTP 400 para formato inválido, 401 para sesión inválida, 413 para exceso de tamaño y 503 si falta configuración. Prueba envíos en un entorno aislado, ya que una subida válida escribe un archivo en el repositorio configurado en la función.

```mermaid
sequenceDiagram
    actor U as Usuaria
    participant UI as Panel
    participant S as Supabase
    participant F as Función Vercel
    participant G as GitHub
    U->>UI: Iniciar sesión
    UI->>S: Verificar correo y contraseña
    S-->>UI: Devolver sesión
    U->>UI: Seleccionar una foto
    UI->>F: Enviar archivo y token de sesión
    F->>S: Verificar token
    F->>G: Guardar archivo con token del servidor
    F-->>UI: Devolver URL
```

## Pruebas y despliegue

En un entorno de pruebas, comprueba el inicio de sesión, el rechazo de una cuenta sin acceso al panel y la carga de una imagen ficticia. Para desplegar desde la raíz, consulta [vercel.json](vercel.json), que publica el frontend y enruta la función de imágenes. Revisa el destino de las fotos antes de activar la subida. El token de GitHub debe permanecer en el servidor y las políticas de acceso a los datos pertenecen a Supabase.
