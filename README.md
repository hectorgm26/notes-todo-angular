# 📝 Notes App - Angular 18

Aplicación simple de gestión de tareas y recordatorios desarrollada con Angular 18 como proyecto de práctica.

## 🚀 Características

- ✅ Crear nuevas notas/tareas
- ✏️ Editar el título de las notas
- ☑️ Marcar/desmarcar notas como completadas
- 🔄 Integración con API REST (simulada)

## 🛠️ Tecnologías Utilizadas

- **Angular 18** - Framework principal
- **TypeScript** - Lenguaje de programación
- **HttpClient** - Para peticiones HTTP
- **FormsModule** - Para formularios reactivos
- **Router** - Para navegación entre páginas

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── header/           # Componente de cabecera
│   │   ├── note-card/        # Tarjeta individual de nota
│   │   └── create-note/      # Formulario para crear notas
│   ├── pages/
│   │   ├── home/             # Página principal
│   │   └── notes/            # Página de notas
│   ├── services/
│   │   └── note.service.ts   # Servicio de gestión de notas
│   ├── models/
│   │   └── Note.ts           # Modelo de datos de nota
│   ├── app.routes.ts         # Configuración de rutas
│   └── app.config.ts         # Configuración de la aplicación
```

## 🔧 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd notes-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
ng serve
```

4. Abre tu navegador en `http://localhost:4200`

## 🌐 API

La aplicación utiliza una API simulada con Beeceptor para pruebas:
```typescript
API_URL = 'https://ca06b2b5728f9112d908.free.beeceptor.com'
```

### Endpoints utilizados:
- `GET /` - Obtener todas las notas
- `POST /` - Crear una nueva nota

## 📋 Modelo de Datos

```typescript
interface Note {
  id: string;
  title: string;
  marked: boolean;
}
```

## 🎯 Funcionalidades Principales

### Crear Nota
- Formulario con input de texto
- Generación de ID único basado en timestamp
- Petición POST a la API
- Actualización automática de la lista

### Editar Nota
- Actualización del título mediante evento de input
- Sincronización local con el servicio

### Marcar/Desmarcar
- Toggle del estado `marked`
- Visual feedback del estado completado

### Manejo de Estados
- ⏳ Estado de carga (`isLoading`)
- ❌ Manejo de errores (`hasError`)
- 📊 Visualización condicional con directivas de control de flujo de Angular

## 🔄 Rutas

```typescript
'/' → HomeComponent
'/notes' → NotesComponent
```

## 💡 Modo Offline

El código incluye comentarios para trabajar sin API, usando datos hardcodeados:

```typescript
// Descomentar para modo offline:
this.notes = [
  { id: this.createId(), title: 'Cita con el medico', marked: false },
  { id: this.createId(), title: 'Contraseña del WIFI', marked: true }
];
```

## 🎨 Componentes Standalone

Todos los componentes utilizan la API standalone de Angular 18, eliminando la necesidad de módulos NgModule tradicionales.

## 📝 Notas de Desarrollo

- Las notas se muestran en orden inverso (más reciente primero)
- IDs generados con: `Date.now().toString(36) + Math.random().toString(36).slice(2)`
- Uso de decorador `@Input()` para comunicación padre-hijo
- Implementación de observables para peticiones HTTP

## 🤝 Contribuciones

Este es un proyecto de práctica. Si quieres contribuir:

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Proyecto de práctica con fines educativos.

## 👨‍💻 Autor

Desarrollado como proyecto de aprendizaje de Angular 18.

---
