import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import dayjs from 'dayjs';
import { Checkin, MonthStat } from '../types';

// TODO: .env or app.json에서 가져오도록 변경 예정
const API_BASE = 'http://localhost:3000';

export const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ====== Mock for MVP without backend ======
const key = (ym: string) => `checkins:${ym}`;

export async function mockGetMonth(year: number, month: number): Promise<MonthStat[]> {
  const ym = dayjs().year(year).month(month - 1).format('YYYY-MM');
  const raw = await AsyncStorage.getItem(key(ym));
  const list: Checkin[] = raw ? JSON.parse(raw) : [];
  const start = dayjs(`${ym}-01`);
  const daysInMonth = start.daysInMonth();
  return Array.from({ length: daysInMonth }, (_, i) => {
    const d = start.add(i, 'day').format('YYYY-MM-DD');
    return { date: d, count: list.some(c => c.date === d) ? 1 : 0 };
  });
}

export async function mockAddCheckin(c: Omit<Checkin, 'id'>): Promise<Checkin> {
  const id = Math.random().toString(36).slice(2);
  const item: Checkin = { id, ...c };
  const ym = c.date.slice(0,7);
  const raw = await AsyncStorage.getItem(key(ym));
  const list: Checkin[] = raw ? JSON.parse(raw) : [];
  const exists = list.find(x => x.date === c.date);
  if (exists) throw new Error('이미 오늘 기록이 있어요.');
  list.push(item);
  await AsyncStorage.setItem(key(ym), JSON.stringify(list));
  return item;
}

export async function mockGetRecent(limit = 14): Promise<Checkin[]> {
  // 최근 월 기준으로 두 달치 훑어서 최신순 반환
  const now = dayjs();
  const ymKeys = [key(now.format('YYYY-MM')), key(now.subtract(1,'month').format('YYYY-MM'))];
  const lists = await Promise.all(ymKeys.map(k => AsyncStorage.getItem(k).then(v => v ? JSON.parse(v) : [])));
  return (lists.flat() as Checkin[])
    .sort((a,b) => (a.date < b.date ? 1 : -1))
    .slice(0, limit);
}
