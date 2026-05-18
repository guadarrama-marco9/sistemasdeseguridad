# Sistema de Seguridad Integrado

Aplicación web moderna que integra **Videovigilancia**, **Control de Acceso** y **Alarmas** en una sola plataforma.

## Características

### 📹 Videovigilancia
- Monitoreo de múltiples cámaras en tiempo real
- Indicadores de estado (activa/inactiva)
- Control de grabación manual
- Vista en pantalla completa
- Estadísticas de cámaras activas y grabando

### 🔐 Control de Acceso
- Gestión de usuarios y permisos
- Búsqueda y filtrado de usuarios
- Niveles de acceso (Total, Parcial, Limitado)
- Activación/desactivación de usuarios
- Registro de último acceso
- Roles y departamentos

### 🚨 Sistema de Alarmas
- Alertas en tiempo real
- Clasificación por severidad (Crítica, Alta, Media, Baja)
- Tipos de alarmas (Intrusión, Incendio, Puerta, Sistema)
- Resolución de alarmas
- Filtrado por estado y severidad
- Notificaciones visuales

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar servidor de desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador: `http://localhost:3000`

## Tecnologías Utilizadas

- **React 18** - Framework UI
- **Vite** - Build tool
- **TailwindCSS** - Estilos
- **Lucide React** - Iconos

## Estructura del Proyecto

```
SistemaSeguridad/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación
│   │   ├── Videovigilancia.jsx # Módulo de videovigilancia
│   │   ├── ControlAcceso.jsx   # Módulo de control de acceso
│   │   └── Alarmas.jsx         # Módulo de alarmas
│   ├── utils/
│   │   └── cn.js               # Utilidad para clases CSS
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Uso

1. **Videovigilancia**: Navega a la pestaña para ver todas las cámaras. Haz clic en "Grabar" para iniciar la grabación de una cámara específica.

2. **Control de Acceso**: Gestiona usuarios desde esta pestaña. Puedes buscar, filtrar, agregar nuevos usuarios y activar/desactivar accesos.

3. **Alarmas**: Monitorea las alertas activas. Las alarmas críticas y altas se destacan visualmente. Haz clic en "Resolver" para marcar una alarma como resuelta.

## Personalización

- Modifica los colores en `tailwind.config.js`
- Agrega más cámaras/usuarios/alarmas editando los estados iniciales en cada componente
- Personaliza los componentes en `src/components/`

## Notas

Esta es una aplicación frontend de demostración. Para producción, necesitarás:
- Backend para persistencia de datos
- Integración real con cámaras IP
- Sistema de autenticación
- Base de datos para usuarios y registros
- Servicios de notificación (email, SMS, push)
