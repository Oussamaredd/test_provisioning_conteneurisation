const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

const ticketsRouter = require('./routes/tickets');
app.use('/tickets', ticketsRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`API listening on ${PORT}`));
