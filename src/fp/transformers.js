// Pure function: adds default values immutably
export const transformTicketData = (data, id) => ({
id,
title: data.title,
description: data.description,
status: 'OPEN',
assignedTo: null
});