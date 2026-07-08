import { env } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager(); //abre el archivo services.json, lee los archivos y los guarda en la memoria

console.log("PORT:", env.PORT); //muestra el puerto configurado en este caso el 8080
console.log("SERVICIOS INICIALES:", manager.getServices()); //llama al metodo getServides() que devuelve los servicios existentes

const nuevo = manager.addService({ //crea un nuevo servicio
  name: "Masaje",
  description: "Relajante",
  duration: 60,
  price: 2500,
  category: "Bienestar",
  available: true
}); //llama al metodo addService()

console.log("CREADO:", nuevo); //muestra el servicio creado
console.log("POR ID:", manager.getServiceById(nuevo.id)); //busca el servicio mediante si ID

console.log("ACTUALIZAR:", manager.updateService(nuevo.id, { price: 3000, available: false }));//actualiza el servicio modificando el precio y su disponibilidad
console.log("BORRAR:", manager.deleteService(nuevo.id)); //elimina el servicio recien creado
console.log("FINAL:", manager.getServices()); //muestra la lista final de servicios
