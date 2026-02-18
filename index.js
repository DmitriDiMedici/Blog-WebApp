import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let posts = [
  {
    id: 1,
    title: "Test Post",
    content: "blablabla",
  },
];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts: posts });
});

app.get("/create-post", (req, res) => {
  res.render("modify.ejs", {
    title: "New Post",
    submitBtn: "Save",
    post: null,
  });
});

app.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  const foundPost = posts.find((p) => p.id == id);

  if (foundPost) {
    res.render("modify.ejs", {
      title: "Edit Post",
      submitBtn: "Update",
      post: foundPost,
    });
  } else {
    res.redirect("/");
  }
});

app.post("/submit", (req, res) => {
  const newId = posts.length > 0 ? posts[posts.length - 1].id + 1 : 1;
  const newPost = {
    id: newId,
    title: req.body.title,
    content: req.body.content,
  };
  posts.push(newPost);
  res.redirect("/");
});

app.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  const index = posts.findIndex((p) => p.id == id);

  if (index !== -1) {
    posts[index].title = req.body.title;
    posts[index].content = req.body.content;
  }
  res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
  const id = req.params.id;
  posts = posts.filter((p) => p.id != id);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
