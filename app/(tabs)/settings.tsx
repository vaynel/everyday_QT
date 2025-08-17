import { Text, View } from 'react-native';

export default function Settings() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-xl font-bold mb-3">설정</Text>
      <Text className="text-gray-600">알림 시간, 계정 등은 2주차에 연결합니다.</Text>
    </View>
  );
}
