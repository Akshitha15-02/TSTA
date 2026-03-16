const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Stats
let stats = { totalPlayers:120, competitions:15, downloads:35, admins:5 };

// News
let news = [
  { id:1, title:'National Championship', date:'10 April 2026' },
  { id:2, title:'Regional Competition', date:'25 March 2026' }
];

// Admins
let admins = [
  { id:1, name:'Akshitha', email:'akshitha@xyz.com', role:'Admin' },
  { id:2, name:'Ravi', email:'ravi@xyz.com', role:'Admin' }
];

// Routes
app.get('/api/stats', (req,res)=> res.json(stats));
app.get('/api/news', (req,res)=> res.json(news));
app.delete('/api/news/:id', (req,res)=> {
  news = news.filter(n=>n.id!=req.params.id);
  res.json({success:true});
});
app.get('/api/admins', (req,res)=> res.json(admins));
app.put('/api/admin/:id', (req,res)=>{
  const id = parseInt(req.params.id);
  const index = admins.findIndex(a=>a.id===id);
  if(index!==-1){
    admins[index] = {...admins[index], ...req.body};
    res.json({success:true});
  } else res.status(404).json({error:'Admin not found'});
});
app.delete('/api/admin/:id', (req,res)=>{
  const id = parseInt(req.params.id);
  admins = admins.filter(a=>a.id!==id);
  res.json({success:true});
});

// Start server
app.listen(PORT, ()=> console.log(`Server running at http://localhost:${PORT}`));