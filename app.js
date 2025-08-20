const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const path = require("path");
const moment = require('moment')
// EJS
app.set('view engine', 'ejs');

// Static files
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
// Livereload
const livereload = require("livereload");
const connectLivereload = require("connect-livereload");

const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
        liveReloadServer.refresh("/");
    }, 100);
});

const Customer = require("./customerSchema")
app.get("/", (req, res) => {
    Customer.find()
        .then((result) => {
            console.log(result);
            res.render("index", { arr: result, moment: moment });
        })
        .catch((err) => {
            console.log(err)
        })
})







// Routes
app.get('/', (req, res) => {
    res.render("index");
});

app.get('/user/add.html', (req, res) => {
    res.render("user/add.ejs");
});

// Connect to MongoDB
mongoose.connect("mongodb+srv://Arafa:Arafa123@cluster0.zdjypgk.mongodb.net/3rafa_data?retryWrites=true&w=majority")
    .then(() => {
        console.log('✅ MongoDB connected');
        // Start server بعد نجاح الاتصال
        app.listen(port, () => {
            console.log(`Server running at http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.log('❌ MongoDB connection error:', err);
    });


app.post("/user/add.html", (req, res) => {
    console.log(req.body)

    Customer.create(req.body)
        .then(() => {
            res.redirect("/")
        })
        .catch((err) => {
            console.log(err);
        })
});

app.get("/user/:id", (req, res) => {

    Customer.findById(req.params.id)
        .then((result) => {
            console.log(result)
            res.render("user/view", { obj: result, moment: moment })
        })
        .catch((err) => {
            console.log(err)
        })
})

