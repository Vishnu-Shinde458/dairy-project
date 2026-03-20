 const express = require("express");
 const router = express.Router();
 const db = require("../config/db");

 router.post("/add", (req,res) => {
    const {customerName, quantity,fat,snf,date} = req.body;

    const sql = `INSERT INTO milk_records (customerName,quantity,fat,snf,date)
    VALUES (?, ?, ?, ?, ?)
    `;
    db.query(sql, [customerName, quantity, fat, snf, date], (err,result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({error: "Database error"});
            
        }
        res.json({message: "Milk added successfully"});
    });
 });

 router.get("/all", (req,res) => {
    const sql = "SELECT * FROM milk_records";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(result);

    });
 });
  router.delete("/delete/:id", (req,res) => {
    const id = req.params.id;

    const sql = "DELETE FROM milk_records WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log("DB Error:", err);
            return res.status(500).json({error: "Database error"});
            
        }
        res.json({message : "Record deleted successfully"});
    });
  });
  // update API
  router.put("/update/:id", (req, res) => {
    const id = req.params.id;
    const {customerName, quantity,fat, snf, date} = req.body;
    console.log("UPDATE DATA:", req.body);
    
    const sql = `UPDATE milk_records SET customerName=?, quantity=?, fat=?, snf=?, date=? WHERE id=?`
    ;
    db.query(sql, [customerName, quantity, fat, snf, date, id], (err, result) => {
        if (err) {
            console.log("DB Error:", err);
            return res.status(500).json({error: "Database error"})
            
        }
        res.json({message: "Record updated succssfully"});
    })
  })
 module.exports = router;