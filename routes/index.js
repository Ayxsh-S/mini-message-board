const express = require("express");
const router = express.Router();

const messages = [
  {
    text: "Aloo!",
    user: "Beam",
    added: new Date()
  },
  {
    text: "Potato!",
    user: "Ansh",
    added: new Date()
  }
];

router.get("/", (req, res) => {
    res.render("index", {
        messages: messages,
        title: "Message Board"

    });
});
router.get("/new", (req, res) => {
    res.render("form", {title: "Message Board"});
});
router.post("/new", (req, res) => {
    const { messageText, messageUser } = req.body;
    messages.push({
        text: messageText,
        user: messageUser,
        added: new Date()
    });
    res.redirect("/");
});

module.exports = router;