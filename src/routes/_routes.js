const {Router } = require("express");
const router = Router();

//request and response
router.get("/", (req, res) =>
{
    //res.send("Hello Nogga");
    res.json({Title: "Hello myFriend"});
});

router.use("/characters", require("./characters"));
router.use("/weapons", require("./weapons"));


router.use("/chat", require("./chat"));

module.exports = router;
