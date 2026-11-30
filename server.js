require('dotenv').config();
const express = require('express')
const app = express();
const cors = require('cors')
const port = process.env.PORT || 5000;
const db = require('./db')

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin : "http://localhost:5173"
}))
app.get('/expenses',async (req,res)=>{
  try{
    const [expenses] = await db.query('SELECT * FROM expenses')
    res.status(200).json({
      success : true,
      expenses : expenses
    })
  }catch(err){
    res.status(500).json({
      success : false,
      error : err.message
    })
  }
    
})

app.post('/expenses',async (req, res) => {
  try{
    
    const { title, amount, category, date } = req.body;
    const [result] = await db.execute('INSERT INTO expenses (title,amount,category,expense_date) VALUES(?,?,?,?)',[
      title,amount,category,date
    ])
    res.status(201).json({
      success : false,
      message : "Added successfully",
      expenses :{
        id : result.insertId,
        title,amount,category,date
      }
      
    })
    
  }catch(err){
    res.status(500).json({
      success : false,
      error : err.message
    })
  }
  
});

app.delete('/expense/:id',async (req, res) => {
  try{
    const { id } = req.params;
    await db.query('DELETE FROM expenses WHERE id = ?',[id])
    res.status(200).json({
      success: true,
      message: "Expense deleted successfully"
    });
  }catch(err){
    res.status(500).json({
      success : false,
      error : err.message
    })
  }
});

app.listen(port,()=>{
    console.log(`Server running on port ${port}....`);
})