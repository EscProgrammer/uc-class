const formatter = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

export const formatDate = (date: Date) => formatter.format(date);
