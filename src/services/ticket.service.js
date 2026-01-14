import fs from 'fs/promises';
import { Ticket } from '../domain/Ticket.js';
import { validateTicketInput } from '../fp/validators.js';
import { transformTicketData } from '../fp/transformers.js';
import { canCloseTicket } from '../fp/rules.js';


const DATA_PATH = './src/data/tickets.json';

const readTickets = async () => {
	try {
		const raw = await fs.readFile(DATA_PATH, 'utf8');
		const data = JSON.parse(raw);
		return data.tickets || [];
	} catch (err) {
		// File missing or invalid -> return empty array
		return [];
	}
};

const writeTickets = async (tickets) => {
	// Preserve other top-level properties (e.g., users) when writing
	let out = { tickets };
	try {
		const raw = await fs.readFile(DATA_PATH, 'utf8');
		const existing = JSON.parse(raw);
		out = { ...existing, tickets };
	} catch (err) {
		// ignore - we'll write a file with tickets and no users
	}
	await fs.writeFile(DATA_PATH, JSON.stringify(out, null, 2));
};


export const createTicket = async (data) => {
const validation = validateTicketInput(data);
if (!validation.valid) throw new Error(validation.message);


const tickets = await readTickets();
const newTicketData = transformTicketData(data, Date.now().toString());


const ticket = new Ticket(newTicketData);
tickets.push(ticket);


await writeTickets(tickets);
return ticket;
};


export const getAllTickets = async () => readTickets();

export const getTicketById = async (id) => {
	const tickets = await readTickets();
	return tickets.find(t => t.id === id) || null;
};


export const updateTicketStatus = async (id, status) => {
const tickets = await readTickets();
const ticket = tickets.find(t => t.id === id);


if (!ticket) throw new Error('Ticket not found');


if (status === 'CLOSED' && !canCloseTicket(ticket)) {
throw new Error('Ticket must be assigned before closing');
}


ticket.status = status;
await writeTickets(tickets);
return ticket;
};

export const deleteTicket = async (id) => {
	const tickets = await readTickets();
	const idx = tickets.findIndex(t => t.id === id);
	if (idx === -1) throw new Error('Ticket not found');

	const ticket = tickets[idx];
	tickets.splice(idx, 1);
	await writeTickets(tickets);
	return { message: 'Ticket deleted successfully' };
};

export const assignAgent = async (id, agentId) => {
	if (!agentId) throw new Error('agentId is required');
	const tickets = await readTickets();
	const ticket = tickets.find(t => t.id === id);
	if (!ticket) throw new Error('Ticket not found');
	ticket.assignedTo = agentId;
	await writeTickets(tickets);
	return ticket;
};