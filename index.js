const express = require('express');
const app = express();
const port = 3000;
const path = require("path");

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));


// import { v4 as uuidv4 } from 'uuid';
// // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
const { v4: uuidv4 } = require('uuid');



app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});



//---------Index Route-------------
let posts = [
    {
        id: uuidv4(),
        username: "apnacollage",
        content: "I love Coding"
    },
    {
        id: uuidv4(),
        username: "kasuhal vadher",
        content: "I love Coding"
    },
    {
        id: uuidv4(),
        username: "Urvashi vadher",
        content: "I love Coding"
    },
    {
        id: uuidv4(),
        username: "gopal bhalani",
        content: "I got selsected"
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/", (req, res) => {
    res.send("Server working well");
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    // res.send("post req working");
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("show.ejs", { post });
});


var methodOverride = require('method-override')

app.use(methodOverride('_method'))


app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    let newContent = req.body.content;
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});


app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});