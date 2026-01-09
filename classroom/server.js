const express = require("express");
const app = express();
const users = require("./routes/user.js");
const post = require("./routes/post.js");



app.listen(3000, () => {
  console.log("server is listing to 3000");
});