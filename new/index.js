const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs'); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')));



app.get('/', (req, res) => {
    fs.readdir('./files', (err, files) => {
        if (err) return res.send("Error reading directory");

        const notes = files.map(filename => {
            const content = fs.readFileSync(`./files/${filename}`, 'utf-8');
            return {
                title: filename.replace('.txt', ''),
                description: content,
                filename
            };
        });

        res.render('index', { notes });
    });
});


app.post('/create', (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.send("Title and Description required");
    }

    const filePath = `./files/${title}.txt`;

    fs.writeFile(filePath, description, (err) => {
        if (err) return res.send("Error saving the file");
        res.redirect('/');
    });
});

app.get('/read/:filename', (req, res) => {
    const filePath = `./files/${req.params.filename}`;
    const content = fs.readFileSync(filePath, 'utf-8');
    
    res.send(`<pre>${content}</pre>`);
});

app.get('/delete/:filename', (req, res) => {
    const filePath = `./files/${req.params.filename}`;

    fs.unlink(filePath, (err) => {
        if (err) return res.send("Error deleting file");
        res.redirect('/');
    });
});

app.get('/edit/:filename', (req, res) => {
    res.render('edit', {filename: req.params.filename})
});

app.post('/edit', (req, res) => {
  fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error renaming file');
    }
    res.redirect('/');
  });
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
