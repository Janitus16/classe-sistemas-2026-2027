var mysql = require("mysql");

var bddConnection = mysql.createConnection({
    host : "localhost",
    user : "ServerUser",
    password : "user",
    database : "mydb"
})

bddConnection.connect( (error) => {
    if (error) {
        console.log("Error on connect BDD: " + error.message);
        return;
    }

    app.set("bdd", bddConnection);
    console.log("Can get connected using app.get(\"bdd\")");




    //bddConnection.query("select * from Users", (err, result, fields) => {
    bddConnection.query("select Username from Users", (err, result, fields) => {

        if (err)
            console.log("Select Error: " + err);
        else {
            console.log("Select Result: " + result);

            for (res of result) {
                console.log(res)
            }
        }
    });

    console.log("BDD Connected!");
})