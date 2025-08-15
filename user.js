const express = require('express');
const connection = require('./connection');
const app = express();

app.get('/get', (req, res) => {
    var query = "select * from mytable";
    connection.query(query, (err, results) => {
        if (!err) {
            return res.status(200).json(results);
        }
        else {
            return res.status(500).json(err);
        }
    })
});


app.patch('/update', (req, res) => {
    let user = req.body;
    var query = "UPDATE mytable SET name = ? WHERE id = ?";
    connection.query(query, [user.name, user.id], (err, results) => {
        if (!err) {
            if (results.affectedRows == 0) {
                return res.status(404).json({ message: "User ID not found" });
            }
            return res.status(200).json({ message: "User updated successfully" });
        } else {
            return res.status(500).json({ error: err.message });
        }
    });
});



app.post('/post',(req,res)=>{
    const use=req.body;
    
    var query="INSERT INTO mytable (id,name,branch) VALUES (?,?,?)";
    connection.query(query,[use.id,use.name,use.branch],(err)=>{
        if (err) {
            console.error('Error inserting data: ', err);
            // res.status(500).send('Error inserting data');
        } else {
            console.log('Data inserted successfully');
            res.status(200).send('Data inserted successfully');
        }
    });
});
app.delete('/mytable/:name', (req, res) => {
    const name = req.params.name;
    
    var query = "DELETE FROM mytable WHERE name = ?";
    connection.query(query, [name], (err, result) => {
        if (err) {
            console.error('Error deleting data: ', err);
            return res.status(500).send('Error deleting data',err);
        }
        console.log('Data deleted successfully');
        res.status(200).send('Data deleted successfully');
    });
});

module.exports=app;