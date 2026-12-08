import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

const TIME_OPTIONS = ['8:30 PM', '9:30 PM', '10:30 PM'];

export function SafetyPlanCard({
  checkIn,
  onToggleCheckIn,
  arrival,
  onChangeArrival,
  contact,
  onChangeContact,
}: {
  checkIn: boolean;
  onToggleCheckIn: () => void;
  arrival: string;
  onChangeArrival: (time: string) => void;
  contact: string;
  onChangeContact: (value: string) => void;
}) {
  return (
    <View className="p-4 rounded-[21px] bg-white border border-[#E9D9D0] gap-3">
      <Text className="font-poppins-bold text-[9px] tracking-[1.15px] text-[#B0244F]">YOUR PRIVATE PLAN</Text>

      <View className="flex-row items-center gap-2.5">
        <View className="flex-1">
          <Text className="font-poppins-bold text-[13px] text-plum">Arrival check-in</Text>
          <Text className="font-poppins-regular text-[10px] leading-[14px] text-[#5F5155] mt-0.5">
            We will remind you to confirm that you got home safely.
          </Text>
        </View>
        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: checkIn }}
          onPress={onToggleCheckIn}
          className={`w-[46px] h-[27px] rounded-[15px] p-[3px] ${checkIn ? 'bg-pink' : 'bg-[#E9D9D0]'}`}
        >
          <View className={`w-[21px] h-[21px] rounded-[11px] bg-white ${checkIn ? 'ml-[19px]' : ''}`} />
        </Pressable>
      </View>

      <Text className="font-poppins-bold text-[9px] tracking-[1.05px] text-[#7A5A12]">CHECK-IN TIME</Text>
      <View className="flex-row gap-1.5">
        {TIME_OPTIONS.map((time) => {
          const active = arrival === time;
          return (
            <Pressable
              key={time}
              onPress={() => onChangeArrival(time)}
              className={`flex-1 min-h-9 rounded-xl items-center justify-center border ${
                active ? 'bg-[#FFF8E9] border-[#F4D170]' : 'border-[#E9D9D0]'
              }`}
            >
              <Text className={`font-poppins-semibold text-[9.5px] ${active ? 'text-plum' : 'text-[#5F5155]'}`}>{time}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text className="font-poppins-bold text-[9px] tracking-[1.05px] text-[#7A5A12]">TRUSTED CONTACT (OPTIONAL)</Text>
      <TextInput
        value={contact}
        onChangeText={onChangeContact}
        placeholder="Name or phone number"
        placeholderTextColor="#76686C"
        className="h-11 rounded-[13px] px-3 border border-[#E9D9D0] font-poppins-regular text-[11px] text-plum"
      />
      <Text className="font-poppins-regular text-[9px] leading-[13px] text-[#5F5155]">
        This stays private. A real alert is sent only after you choose to enable it in production.
      </Text>
    </View>
  );
}
