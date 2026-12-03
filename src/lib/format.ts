const ptBR = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const shortMonth = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' });
const longMonth = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'UTC' });
const longMonthYear = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const monthDate = (month: string) => new Date(`${month}-01T00:00:00Z`);

export const price = (value: number) => ptBR.format(value);
export const monthLabel = (month: string) => shortMonth.format(monthDate(month)).replace('.', '');
export const monthNameOnly = (month: string) => longMonth.format(monthDate(month));
export const fullMonthLabel = (month: string) => longMonthYear.format(monthDate(month));
export const monthYearLabel = (month: string) => `${monthLabel(month)}/${month.slice(0, 4)}`;
