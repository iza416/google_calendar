interface GoogleEventInput {
  titulo: string;
  descricao: string;
  localizacao: string;
  startTime: string;
  endTime: string;
}

export const createGoogleCalendarEvent = async (accessToken: string, eventData: GoogleEventInput) => {
  const url = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';

  const eventBody = {
    summary: eventData.titulo,
    location: eventData.localizacao,
    description: eventData.descricao,
    start: {
      dateTime: new Date(eventData.startTime).toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    end: {
      dateTime: new Date(eventData.endTime).toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventBody),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Detalhes do erro do Google:', errorData);
    throw new Error('Erro ao criar evento no Google Calendar');
  }

  return await response.json();
};