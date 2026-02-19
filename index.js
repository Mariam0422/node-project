import express from "express";
import mongoose from "mongoose";
import { registorValidator, loginValidator, postCreateValidation } from "./validations.js";
import checkAuth from "./utils/checkAuth.js";
import { register, login, getMe } from "./controllers/UserVontroller.js";
import { create, getAll, getOne, remove, update } from "./controllers/PostController.js";

mongoose
  .connect(`mongodb+srv://mariam:Ahm79971@cluster1.1wkumip.mongodb.net/blog`)
  .then(() => console.log("DB ok"))
  .catch((err) => console.log(("DB Error", err)));

const app = express();

app.use(express.json());

app.post("/auth/login", loginValidator, login);
app.post("/auth/register", registorValidator, register);
app.get("/auth/me", checkAuth, getMe);


app.get("/posts", getAll )
app.get("/posts/:id", getOne)
app.post("/posts",checkAuth, postCreateValidation, create);
app.delete("/posts/:id", checkAuth, remove);
app.patch("/posts/:id", checkAuth, update);

app.listen(4444, (err) => {
  if (err) {
    return console.log(err);
  }
  console.log("Server OK");
});
