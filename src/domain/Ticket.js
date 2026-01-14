// Ticket represents a real-world support ticket
export class Ticket {
constructor({ id, title, description, status = 'OPEN', assignedTo = null }) {
this.id = id;
this.title = title;
this.description = description;
this.status = status;
this.assignedTo = assignedTo;
}


// Encapsulated behavior
assignAgent(agentId) {
this.assignedTo = agentId;
}


updateStatus(newStatus) {
this.status = newStatus;
}
}