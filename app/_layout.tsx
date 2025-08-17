import { QueryClientProvider } from '@tanstack/react-query';
import { Tabs } from 'expo-router';
import '../assets/css/global.css'; // ✅ Tailwind 스타일 주입
import { queryClient } from '../lib/query';


export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="(tabs)/index" options={{ title: '홈' }} />
        <Tabs.Screen name="(tabs)/checkin" options={{ title: '기록' }} />
        <Tabs.Screen name="(tabs)/history" options={{ title: '히스토리' }} />
        <Tabs.Screen name="(tabs)/settings" options={{ title: '설정' }} />
      </Tabs>
    </QueryClientProvider>
  );
}
