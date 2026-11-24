const { Router } = require("express");
const router = Router();

router.get("/allWeapons", (req, res) => {
        const weapons = require("../statics/allWeapons.json");

        res.json(weapons);

});

module.exports = router;