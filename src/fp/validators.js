// Pure function: validates ticket input
export const validateTicketInput = (data) => {
if (!data.title || !data.description) {
return { valid: false, message: 'Title and description are required' };
}
return { valid: true };
};