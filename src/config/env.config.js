import dotenv from "dotenv"; //importa una libreria que permite leer las variables desde un archivo .env

dotenv.config(); //carga esas varaibles en process.env, para que puedan ser usadas en cualquier parte del proyecto

const required = ["PORT", "NODE_ENV"]; //define variables obligatorias

for (const key of required) { //recorre el arreglo, port y luego node_env
  if (!process.env[key]) { //se fija si la variable existe
    throw new Error(`Falta la variable de entorno ${key}`); //sino existe lanza un error y para el programa
  }
}

export const env = { //exporta ambas variables 
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV
};
