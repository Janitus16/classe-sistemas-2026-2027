const { Router } = require("express"); //Router, es un metodo de express que nos permite crear rutas de manera modular
const router = Router(); //router, es una variable que nos permite crear rutas de manera modular

// req = request, res = response, son los objetos que nos permiten manejar las peticiones y respuestas del servidor
router.get("/", (req, res) => {
    res.send({Tittle: "Hello, World!"});
});

router.use("/characters", require("./characters"));
router.use("/weapons", require("./weapons"));

module.exports = router; //module.exports, es para exportar el router y poder usarlo en otros archivos