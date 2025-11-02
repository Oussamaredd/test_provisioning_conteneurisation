const express = require('express');
const router = express.Router();
const {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket
} = require('../modules/ticket');

// GET all tickets
router.get('/', async (req, res) => {
  const tickets = await getAllTickets();
  res.json(tickets);
});

// GET ticket by id
router.get('/:id', async (req, res) => {
  const ticket = await getTicketById(parseInt(req.params.id));
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json(ticket);
});

// POST create ticket
router.post('/', async (req, res) => {
  const ticket = await createTicket(req.body.title, req.body.status);
  res.status(201).json(ticket);
});

// PUT update ticket
router.put('/:id', async (req, res) => {
  const ticket = await updateTicket(parseInt(req.params.id), req.body);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json(ticket);
});

// DELETE ticket
router.delete('/:id', async (req, res) => {
  const ticket = await deleteTicket(parseInt(req.params.id));
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  res.json(ticket);
});

module.exports = router;
