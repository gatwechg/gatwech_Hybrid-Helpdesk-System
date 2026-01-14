import * as service from '../services/ticket.service.js';

// POST /api/tickets
// Creates a new ticket
export const createTicket = async (req, res) => {
try {
const ticket = await service.createTicket(req.body);
res.status(201).json(ticket);
} catch (err) {
res.status(400).json({ error: err.message });
}
};

// GET /api/tickets
// Retrieves all tickets
export const getTickets = async (req, res) => {
const tickets = await service.getAllTickets();
res.json(tickets);
};
// GET /api/tickets/:id
// Retrieves a ticket by ID

export const getTicketById = async (req, res) => {
	try {
		const ticket = await service.getTicketById(req.params.id);
		if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
		return res.json(ticket);
	} catch (err) {
		return res.status(500).json({ error: err.message });
	}
};

// PUT /api/tickets/:id
// Updates the status of a ticket
export const updateStatus = async (req, res) => {
try {
const ticket = await service.updateTicketStatus(req.params.id, req.body.status);
res.json(ticket);
} catch (err) {
res.status(400).json({ error: err.message });
}
};


// DELETE /api/tickets/:id
// Closes (deletes) a ticket
export const deleteTicket = async (req, res) => {
try {
await service.deleteTicket(req.params.id);
res.json({ message: 'Ticket deleted successfully' });
} catch (err) {
res.status(400).json({ error: err.message });
}
};

// PUT /api/tickets/:id/assign
export const assignAgent = async (req, res) => {
	try {
		const ticket = await service.assignAgent(req.params.id, req.body.assignedTo);
		res.json(ticket);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};