import dayjs from 'dayjs';

export const today = () => dayjs().format('YYYY-MM-DD');
export const ymOf = (d: string) => d.slice(0,7);
export const human = (d: string) => dayjs(d).format('YYYY.MM.DD (ddd)');
