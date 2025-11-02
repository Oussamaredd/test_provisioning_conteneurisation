const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(__dirname));
app.get('/api/health', (req,res)=> res.redirect('http://tickethotel-api:8000/health'));
app.listen(PORT, ()=> console.log(`Frontend listening on ${PORT}`));
