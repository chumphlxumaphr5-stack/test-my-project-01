const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use('/students', (req, res) =>{
    res.json([
        {id: 1, name: 'Golf'},
    ])

})
app.listen(3000, () =>{
    console.log('Server started');
})