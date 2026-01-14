// Business rule: ticket can be closed only if assigned
export const canCloseTicket = (ticket) => {
	if (!ticket) return false;
	return ticket.assignedTo !== null;
};