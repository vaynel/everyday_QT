import dayjs from 'dayjs';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import CalendarGrid from '../../components/CalendarGrid';
import { mockGetMonth } from '../../lib/api';
import { MonthStat } from '../../types';

export default function Home() {
  const [stats, setStats] = useState<MonthStat[]>([]);
  const y = dayjs().year();
  const m = dayjs().month() + 1;

  useEffect(() => { (async () => setStats(await mockGetMonth(y, m)))(); }, []);

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold">이번 달 말씀 나눔</Text>
      <CalendarGrid stats={stats} />

      <View className="mt-6 flex-row gap-3">
        <Link href="/(tabs)/checkin" asChild>
          <Pressable className="px-4 py-3 bg-black rounded-2xl">
            <Text className="text-white">오늘 기록하기</Text>
          </Pressable>
        </Link>
        <Link href="/(tabs)/history" asChild>
          <Pressable className="px-4 py-3 bg-gray-800 rounded-2xl">
            <Text className="text-white">기록 보기</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}
