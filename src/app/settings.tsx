import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useStore } from '../store';

export default function SettingsScreen() {
  const router = useRouter();
  const currentTier = useStore((state) => state.currentTier);
  const setTier = useStore((state) => state.dispatchAction);

  return (
    <View className="flex-1 items-center justify-center bg-white px-6 py-6">
      <Text className="mb-2 text-3xl font-bold text-gray-800">הגדרות פרופיל</Text>

      <Text className="mb-8 text-lg text-gray-500">
        הרמה שנשמרה בסטור: <Text className="text-xl font-extrabold text-blue-600">{currentTier}</Text>
      </Text>

      <View className="w-full max-w-xs">
        <Pressable
          className="mb-3 items-center rounded-2xl bg-blue-500 p-4"
          onPress={() => setTier({ status: 'TIER_UPGRADE', newTier: 'VIP' })}
        >
          <Text className="text-lg font-bold text-white">שדרג לרמה 1</Text>
        </Pressable>

        <Pressable
          className="mb-3 items-center rounded-2xl bg-indigo-500 p-4"
          onPress={() => setTier({ status: 'TIER_UPGRADE', newTier: 'PREMIUM' })}
        >
          <Text className="text-lg font-bold text-white">שדרג לרמה 2</Text>
        </Pressable>

        <Pressable
          className="mb-3 items-center rounded-2xl bg-purple-500 p-4"
          onPress={() => setTier({ status: 'TIER_UPGRADE', newTier: 'BASIC' })}
        >
          <Text className="text-lg font-bold text-white">שדרג לרמה 3</Text>
        </Pressable>

        <View className="my-4 border-t border-gray-200" />

        <Pressable className="items-center rounded-2xl border border-gray-300 p-4" onPress={() => router.back()}>
          <Text className="text-base font-semibold text-gray-700">חזור למסך הבית</Text>
        </Pressable>
      </View>
    </View>
  );
}
