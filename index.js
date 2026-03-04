import express from "express";
import multer from "multer";
import mongoose from "mongoose";
import cors from 'cors';
import { registorValidator, loginValidator, postCreateValidation } from "./validations.js";
import { register, login, getMe } from "./controllers/UserVontroller.js";
import { create, getAll, getOne, getLastTags, remove, update } from "./controllers/PostController.js";
import { handleValidationErrors, checkAuth} from "./utils/index.js";

mongoose
  .connect(`mongodb+srv://mariam:Ahm79971@cluster1.1wkumip.mongodb.net/blog`)
  .then(() => console.log("DB ok"))
  .catch((err) => console.log(("DB Error", err)));

const app = express();

const storage = multer.diskStorage({
  destination: (_, __, cb) => {
    cb(null, 'uploads');
  },
  filename: (_, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({storage});

app.use(express.json());
app.use(cors()); 
app.use("/uploads", express.static("uploads"))

app.post("/auth/login", loginValidator, handleValidationErrors,  login);
app.post("/auth/register", registorValidator, handleValidationErrors,  register);
app.get("/auth/me", checkAuth, getMe);

app.post("/upload", checkAuth, upload.single('image'), (req, res) => {
  try{
  res.json({
    url: `/uploads/${req.file.originalname}`
  })
  } catch (err){
      console.log(err); 
      return res.status(500).json({
        message: "error"
      })     
  }

});
app.get("/tags", getLastTags )
app.get("/posts", getAll )
app.get("/posts/tags", getLastTags )
app.get("/posts/:id", getOne)
app.post("/posts",checkAuth, postCreateValidation,handleValidationErrors, create);
app.delete("/posts/:id", checkAuth, remove);
app.patch("/posts/:id", checkAuth, postCreateValidation, handleValidationErrors, update);

app.listen(4444, (err) => {
  if (err) {
    return console.log(err);
  }
  console.log("Server OK");
});
