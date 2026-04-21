# CRUD de Viajes - Aplicación Angular

## 📋 Descripción

Aplicación Angular que implementa un CRUD (Create, Read, Update, Delete) funcional en memoria para gestionar viajes. Permite crear, editar, eliminar y visualizar registros de viajes con los campos: destino, país y presupuesto.

## ✨ Características

- ✅ **Crear viajes**: Agrega nuevos viajes con destino, país y presupuesto
- ✅ **Leer viajes**: Visualiza todos los viajes en una tabla interactiva
- ✅ **Editar viajes**: Modifica los datos de viajes existentes
- ✅ **Eliminar viajes**: Elimina viajes del sistema
- ✅ **Almacenamiento en memoria**: Los datos se guardan en tiempo de ejecución
- ✅ **Validación de formulario**: Valida que los campos no estén vacíos
- ✅ **Interfaz responsiva**: Funciona en dispositivos móviles y desktop
- ✅ **Diseño moderno**: Interfaz atractiva con colores gradientes

## 🛠️ Tecnologías Utilizadas

- **Angular 17**: Framework frontend
- **TypeScript**: Lenguaje de programación
- **RxJS**: Programación reactiva
- **Bootstrap/CSS personalizado**: Estilos

## 📦 Requisitos

- Node.js 18+ 
- npm o yarn
- Angular CLI 17+

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar servidor de desarrollo

```bash
ng serve
```

O usando npm directamente:

```bash
npm start
```

### 3. Abrir en navegador

Abre tu navegador y ve a `http://localhost:4200/`

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── app.component.ts       # Componente principal
│   ├── app.component.html     # Template principal
│   ├── app.component.css      # Estilos principales
│   ├── models/
│   │   └── viaje.model.ts     # Interfaz Viaje
│   └── services/
│       └── viaj.service.ts    # Servicio CRUD
├── main.ts                     # Punto de entrada
└── index.html                  # Página HTML
```

## 🎯 Funcionalidades Principales

### Crear Viaje
1. Haz clic en "Agregar Nuevo Viaje"
2. Completa los campos: Destino, País, Presupuesto
3. Haz clic en "Guardar"

### Editar Viaje
1. Busca el viaje en la tabla
2. Haz clic en el botón "Editar"
3. Modifica los campos necesarios
4. Haz clic en "Actualizar"

### Eliminar Viaje
1. Busca el viaje en la tabla
2. Haz clic en el botón "Eliminar"
3. Confirma la eliminación

## 📝 Directivas Angular Utilizadas

- **ngModel**: Vinculación bidireccional de datos en el formulario
- ***ngFor**: Itera sobre los viajes para mostrarlos en la tabla
- ***ngIf**: Muestra/oculta elementos según condiciones
- **[click]**: Maneja eventos de clic en botones
- **[(ngModel)]**: Two-way binding para inputs

## 🎨 Personalización

### Cambiar colores
Edita los valores en [src/app/app.component.css](src/app/app.component.css) (ejemplo: #667eea, #764ba2)

### Agregar más campos
1. Actualiza la interfaz `Viaje` en [src/app/models/viaje.model.ts](src/app/models/viaje.model.ts)
2. Agrega inputs en el formulario HTML
3. Actualiza el servicio si es necesario

## 📱 Responsividad

La aplicación está optimizada para:
- Dispositivos móviles (320px)
- Tablets (768px)
- Desktop (1024px+)

## 🧪 Build para producción

```bash
ng build --configuration production
```

Los archivos compilados estarán en `dist/crud-viajes-angular/`

## 📖 Datos de Ejemplo

La aplicación viene con 3 viajes de ejemplo:
- París, Francia - $2,500
- Tokyo, Japón - $3,000
- Nueva York, Estados Unidos - $2,000

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de modificarlo y adaptarlo a tus necesidades.

## 📄 Licencia

MIT License - Libre para usar en proyectos educativos

---

**Autor**: Estudiante Angular  
**Fecha**: 2026  
**Propósito**: Proyecto CRUD educativo
