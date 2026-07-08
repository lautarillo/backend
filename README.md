# Administrador de Servicios (Node.js - ESM)

Proyecto para gestionar servicios de un sistema de turnos y reservas mediante una clase `ServiceManager`.

## Instalación
1. Clonar el repo
2. Ejecutar:
   npm i

## Ejecución
npm start

## Variables de entorno
Requiere:
- PORT=8080
- NODE_ENV=development

Archivo local:
- .env (no se sube al repo)

## Recurso: services
Los servicios se cargan desde:
- src/data/services.json

Cada servicio tiene esta forma:
{ id, name, description, duration, price, category, available }

## Ejemplos de uso

### getServices()
Devuelve todos los servicios.

### getServiceById(id)
Devuelve el servicio o null si no existe.

### addService(serviceData)
Agrega un servicio.
Genera automáticamente el `id`.
Rechaza servicios incompletos.

### updateService(id, updatedData)
Actualiza un servicio.
No permite modificar el `id`.
Devuelve null si el servicio no existe.

### deleteService(id)
Elimina un servicio.
Devuelve null si no existe.

## Ejemplo rápido (código)

```js
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager();

const all = manager.getServices();

const one = manager.getServiceById("1");

const created = manager.addService({
  name: "Masaje",
  description: "Relajante",
  duration: 60,
  price: 2500,
  category: "Bienestar",
  available: true
});

const updated = manager.updateService("1", { price: 900 });

const removed = manager.deleteService("2");


// app.js crea un ServiceManager.
//El constructor lee services.json.
//Los servicios se almacenan en this.services.
//app.js muestra los servicios iniciales.
//Agrega un nuevo servicio con addService().
//Lo busca con getServiceById().
//Lo modifica con updateService().
//Lo elimina con deleteService().
//Finalmente imprime la lista de servicios resultante.