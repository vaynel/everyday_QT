import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { mockGetRecent } from '../../lib/api';
import { human } from '../../lib/date';
import { Checkin } from '../../types';

export default function History() {
  const [items, setItems] = useState<Checkin[]>([]);
  useEffect(() => { (async () => setItems(await mockGetRecent()))(); }, []);

  return (
    <ScrollView className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold mb-3">최근 기록</Text>
      {items.map(c => (
        <View key={c.id} className="mb-3 p-3 rounded-xl border">
          <Text className="font-semibold">{human(c.date)} · {c.passage}</Text>
          {!!c.note && <Text className="mt-1 text-gray-700">{c.note}</Text>}
        </View>
      ))}
      {items.length === 0 && <Text className="text-gray-500">아직 기록이 없어요.</Text>}
    </ScrollView>
  );
}
