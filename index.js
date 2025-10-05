const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res){
    fs.readdir('./Files', function(err, Files){
        console.log(Files);
        res.render('index', {files: Files});  
    });
});

app.get('/Files/:filename', function(req, res){
    fs.readFile(`./Files/${req.params.filename}`, 'utf-8', function(err, filedata){
        res.render('show', {filename : req.params.filename , filedata : filedata})
    })
})

app.post('/create', function(req, res){
    fs.writeFile(`./Files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err){
        res.redirect('/')
    });
});

app.get('/edit/:filename', function(req, res){
    res.render('edit', {filename: req.params.filename});
});

app.post('/edit', function(req, res){
    fs.rename(`./Files/${req.body.previous}`, `./Files/${req.body.new}`, function(err){
        res.redirect('/');
    });
});

app.listen(3000, function(){
    console.log("Server is running...");
})