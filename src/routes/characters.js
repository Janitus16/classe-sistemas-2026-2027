const { Router } = require("express");
const router = Router();

const allCharacters = [
    {
        "name" : "Rick Sanchez",
        "class" : "Scientist",
        "life" : 70,
        "isLife" : true
    },

    {
        "name" : "Morty Smith",
        "class" : "Student",
        "life" : 14,
        "isLife" : true
    },

    {
        "name" : "Summer Smith",
        "class" : "Student",
        "life" : 17,
        "isLife" : true
    },

    {
        "name" : "Beth Smith",
        "class" : "Veterinarian",
        "life" : 34,
        "isLife" : true
    },

    {
        "name" : "Jerry Smith",
        "class" : "Unemployed",
        "life" : 34,
        "isLife" : true
    }
]

router.get("/", (req, res) => {
    if (req.query.id) {
        const id = req.query.id;

        if (!id) {
            res.json(allCharacters);
        }
        else {
            if (allCharacters.length <= id) {
                return res.status(404).send("Character not found");
            }
            else {
                res.json(allCharacters[id]);
            }
        }
    }

    res.json(allCharacters);
});

module.exports = router;