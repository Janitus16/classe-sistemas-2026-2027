const {Router } = require("express");
const router = Router();
router.get("/allWeapons", (req, res) =>
{
    const weapons = require("../statics/allWeapons.json");
    res.json(weapons);
});

router.get("/selectedWeapon/:id", (req, res) =>
{
    const weapons = require("../statics/allWeapons.json");
    res.json(weapons[req.params.id]);
});

module.exports = router;