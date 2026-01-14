import express from 'express';
import * as controller from './src/controllers/ticket.controller.js';


const app = express();
app.use(express.json());


app.post('/api/tickets', controller.createTicket);
app.get('/api/tickets', controller.getTickets);
app.get('/api/tickets/:id', controller.getTicketById);
app.put('/api/tickets/:id', controller.updateStatus);
app.delete('/api/tickets/:id', controller.deleteTicket); 
app.put('/api/tickets/:id/assign', controller.assignAgent);


export default app;