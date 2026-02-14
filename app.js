const path = require("path");
const express = require("express");
const app = express();
const userModel = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/create", async (req, res) => {
  const { name, email, image } = req.body;
  await userModel.create({ name, email, image });
  res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
  const { id } = req.params;
  await userModel.findByIdAndDelete(id);
  res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
  const { id } = req.params;
  const user = await userModel.findById(id);
  res.render("edit", { user });
});

app.post("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, image } = req.body;
  await userModel.findByIdAndUpdate(id, { name, email, image });
  res.redirect("/read");
})

app.get("/read", async (req, res) => {
  const users = await userModel.find();
  res.render("read", { users });
});

app.listen(3000, () => {
  console.log("Mongo Express Server is running on port 3000");
});


// app.get("/", (req, res) => {
//   res.send("Mongo Express Practise");
// });

// app.get("/create", async (req, res) => {
//   let user = await User.create({
//     name: "daud",
//     username: "daud123",
//     email: "daudl123@gmail.com",
//   });
//   res.send(user);
// });

// app.get("/update", async (req, res) => {
//   let updatedUser = await User.findOneAndUpdate({ username: "shakeel123" }, { name: "shakeel ahmed qureshi" }, { new: true });
//   res.send(updatedUser);
// });

// app.get("/read", async (req, res) => {
//   let users = await User.find();
//   res.send(users);
// });

// app.get("/readone", async (req, res) => {
//   let singleUser = await User.findOne({ username: "shakeel123"});
//   res.send(singleUser);
// });

// app.get("/delete", async (req, res) => {
//   let deletedUser = await User.findOneAndDelete({ username: "shakeel123"});
//   res.send(deletedUser);
// })
