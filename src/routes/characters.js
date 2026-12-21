const {Router } = require("express");
const router = Router();

const allCharacter = 
[
{
    "name" : "Capitana Test", 
    "class" : "healer", 
    "Life" : 67, 
    "isAlive" : true
},
{
    "name" : "Verity", 
    "class" : "Attack", 
    "Life" : 76, 
    "isAlive" : false
}
]


router.get("/", (req, res) =>
{
   // res.json(allCharacter);

   const id = req.query.id;

   if(!id)
   {
    res.json(allCharacter);
   }
   else
   {
    if(allCharacter.length<id)
    {
        res.status(404).send("Character not found");
    }
    else
    {
    res.json(allCharacter[id])
    }
    
   }
});
module.exports = router;


/*
/characters/?id=x
*/