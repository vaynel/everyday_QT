// app/index.tsx
import dayjs from "dayjs";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type DayCell = { date: string; count: number };
const makeMock = () => Array.from({length: 30}, (_,i)=>({
  date: dayjs().startOf('month').add(i,'day').format('YYYY-MM-DD'),
  count: Math.random() > 0.6 ? 1 : 0,
}));

export default function Home() {
  const [days, setDays] = useState<DayCell[]>([]);
  useEffect(()=>{ setDays(makeMock()); },[]);
  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold mb-4">이번 달 말씀 나눔</Text>
      <View className="flex-row flex-wrap">
        {days.map(d=>(
          <View key={d.date} className={`w-10 h-10 m-1 rounded-lg items-center justify-center ${d.count? "bg-green-300":"bg-gray-200"}`}>
            <Text className="text-xs">{dayjs(d.date).date()}</Text>
          </View>
        ))}
      </View>

      <View className="mt-6 flex-row gap-3">
        <Link href="/checkin" asChild>
          <Pressable className="px-4 py-3 bg-black rounded-2xl">
            <Text className="text-white">오늘 기록하기</Text>
          </Pressable>
        </Link>
        <Link href="/history" asChild>
          <Pressable className="px-4 py-3 bg-gray-800 rounded-2xl">
            <Text className="text-white">기록 보기</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}
