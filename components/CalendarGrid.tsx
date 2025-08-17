import dayjs from 'dayjs';
import { Text, View } from 'react-native';
import { MonthStat } from '../types';

type Props = { stats: MonthStat[] };

export default function CalendarGrid({ stats }: Props) {
  // 1일의 요일 오프셋 계산
  const first = stats[0]?.date ?? dayjs().startOf('month').format('YYYY-MM-01');
  const offset = dayjs(first).day(); // 0:Sun ~ 6:Sat

  return (
    <View className="mt-2">
      <View className="flex-row justify-between mb-2">
        {['일','월','화','수','목','금','토'].map(d => (
          <Text key={d} className="w-10 text-center text-gray-500">{d}</Text>
        ))}
      </View>

      <View className="flex-row flex-wrap">
        {Array.from({ length: offset }).map((_, i) => (
          <View key={`sp-${i}`} className="w-10 h-10 m-1" />
        ))}
        {stats.map(s => (
          <View
            key={s.date}
            className={`w-10 h-10 m-1 rounded-lg items-center justify-center ${s.count ? 'bg-green-300' : 'bg-gray-200'}`}
          >
            <Text className="text-xs">{dayjs(s.date).date()}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
