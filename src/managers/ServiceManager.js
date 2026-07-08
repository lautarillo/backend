import fs from "node:fs"; //importa el metodo File System de Node para leer y escribir archivos
import path from "node:path"; //para trabajar con rutas(paths)
import { fileURLToPath } from "node:url"; //convierte la url del modulo actual a una ruta normal del SO

export default class ServiceManager { //se  ejecuta al hacer new  ServivceManager en app.js
  constructor(servicesPath) {
    const __filename = fileURLToPath(import.meta.url); //obtiene la ruta completa del archivo actual
    const __dirname = path.dirname(__filename); //obtiene solo la carpeta donde esta ela rchivoa ctual

    const defaultPath = path.resolve(__dirname, "../data/services.json"); //construye la ruta al archivo .json
    const resolvedPath = servicesPath ?? defaultPath; //si existe servidesPath usar ese, sino usar defaultPath

    const raw = fs.readFileSync(resolvedPath, "utf-8"); //lee el .json y devuelve un texto: [{"id":"1", "name":"corte"}]
    const initialServices = JSON.parse(raw); //convierte el texto obtenido arriba en un arreglo de JS

    this.services = Array.isArray(initialServices) ? initialServices : []; //comprueba que realmente sea un array, si lo es lo usa y sino crea un array vacio
  }

  getServices() { //metodo para devolver los servicios
    return this.services; //devuelve el arreglo
  }

  getServiceById(id) { //recibe el id de un producto
    return this.services.find((s) => String(s.id) === String(id)) ?? null; //busca un elemento y lo convierte en texto, si no hay elemento devuelve null
  }

  validateServiceData(serviceData) {//desestructura el array recibido, si llega null usa un objeto vacio
    const {
      name,
      description,
      duration,
      price,
      category,
      available
    } = serviceData ?? {};

    const missing = []; //crea un arreglo vacio donde guarda los campos faltantes, si no existe uno de los paraametros lo agrega al arreglo

    if (!name) missing.push("name");
    if (!description) missing.push("description");
    if (duration == null) missing.push("duration");
    if (price == null) missing.push("price");
    if (!category) missing.push("category");
    if (available == null) missing.push("available"); // permite false

    if (missing.length) { //si el arreglo tiene elementos lanza un error y se para el programa avisando los campos faltantes
      throw new Error(`Servicio incompleto. Faltan: ${missing.join(", ")}`);
    }
  }

  addService(serviceData) {
    this.validateServiceData(serviceData); //valida que los datos sean validos

    const newId = String(this.services.length + 1); //calcula nuevo id, si previamente habia 4 servicios, el nuevo servicio queda con el id 5

    const { name, description, duration, price, category, available } = serviceData; //extrae las propiedades del objeto recibido

    const newService = { //crea el nuevo objeto con el id nuevo
      id: newId,
      name,
      description,
      duration,
      price,
      category,
      available
    };

    this.services.push(newService); //con push, agrega el nuevo objeto al array
    return newService; //lo devuelve
  }

  updateService(id, updatedData) {
    const service = this.getServiceById(id); //busca el servicio por id
    if (!service) return null; // si no existe devuelve null

    const { id: _ignoreId, ...rest } = updatedData ?? {}; // Ignora cualquier id que venga en la actualización. Guarda el resto de las propiedades en rest.
    const merged = { ...service, ...rest }; // combina ambos objetos, los datos nuevos reemplazan a los viejos

    this.validateServiceData(merged);

    Object.assign(service, merged); //actualiza el objeto original
    return service; //devuelve el servicio actualizado
  }

  deleteService(id) {
    const index = this.services.findIndex((s) => String(s.id) === String(id)); //busca la posicion del servicio
    if (index === -1) return null; //sino existe finaliza

    const [deleted] = this.services.splice(index, 1); //con splice() eliminamos un elemento del arreglo
    return deleted; // lo devolvemos
  }
}
