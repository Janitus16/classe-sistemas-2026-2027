//Init
const express = require("express");                     //require, coje un bloque completo de codigo y lo mete en una variable

// App, es el construtor de express.
app = express();

//Settings
app.set("port", process.env.PORT || 3000);                      //process.env.PORT, es una variable de entorno, si no existe, se le asigna el puerto 3000
app.set("json spaces", 2);                                      //json spaces, es para que el json se vea bonito, con espacios y saltos de linea

//Middlewares
const morgan = require("morgan");                               //morgan, es un middleware que nos permite ver las peticiones que se hacen al servidor
app.use(morgan("dev"));                                         //morgan("dev"), es para que nos muestre las peticiones en la consola, con el metodo, la url y el tiempo que tarda en responder
//app.use(morgan("combined"));                                  //morgan("combined"), es para que nos muestre las peticiones en la consola, con el metodo, la url, el tiempo que tarda en responder y el codigo de estado

//Express URL work setup
app.use(express.urlencoded({ extended: false }));               //express.urlencoded, es para que podamos recibir datos de formularios, extended: false, es para que no se pueda enviar objetos anidados
app.use(express.json());                                        //express.json, es para que podamos recibir datos en formato json

const path = require("path");                                    //path, es un modulo de nodejs que nos permite trabajar con rutas de archivos y directorios
app.use(express.static(path.join(__dirname, "public")));        //express.static, es para que podamos servir archivos estaticos, path.join, es para unir rutas de archivos y directorios, __dirname, es una variable de entorno que nos da la ruta del directorio actual

//Auxiliar Class
const ipHelper = require("ip");                                 

const http = require("http");
const server = http.createServer(app);                          //http.createServer, es para crear un servidor http, app, es el constructor de express

//TODO IO
const  { Server } = require("socket.io");                              //socket.io, es un modulo que nos permite trabajar con sockets, Server, es el constructor de socket.io
const io = new Server(server);                                  //new Server, es para crear un servidor de sockets, server, es el servidor http que creamos antes

app.set("io", io);                                              //app.set, es para guardar una variable en el objeto app, "io", es el nombre de la variable, io, es el valor de la variable

require("./BDDCalls/bddCalls");

app.use(require("./routes/_routes"));


//TODO RUTAS DOSTINTAS



server.listen(app.get("port"), () => {                          //server.listen, es para que el servidor escuche en el puerto que le pasamos, app.get("port"), es para que nos devuelva el puerto que le pasamos
    const ip = ipHelper.address();
    const port = app.get("port");

    const url = "http://" + ip + ":" + port + "/";                        //url, es la url que nos devuelve el servidor, ip, es la ip del servidor, port, es el puerto del servidor

    console.log("Servidor trabajando en: " + url);
    
})