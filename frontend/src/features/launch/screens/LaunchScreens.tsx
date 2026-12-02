import { useEffect, useRef, type ReactNode } from "react";
import {
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import { Brand, shared } from "../../../components";
import { MemberLoginCard } from "../../../components/auth/MemberLoginCard";
import { matches } from "../../../data";

const destinyOneLogo = require("../../../../assets/destinyone-logo.png");
const heartImage = require("../../../../assets/heart.png");
const backgroundImage = require("../../../../assets/background.png");

/* =========================================================
   PREMIUM BACKGROUND
   ========================================================= */

function PremiumBackground({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        flex: 1,
        overflow: "hidden",
        backgroundColor: "#FFFDFC",
      }}
    >
      <Image
        source={backgroundImage}
        resizeMode="cover"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          height: "100%",
        }}
      />
      {children}
    </View>
  );
}

/* =========================================================
   SPLASH SCREEN
   ========================================================= */

export function SplashScreen() {
  const pulse = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const useNativeDriver = Platform.OS !== "web";

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver,
        }),
      ]),
    );
    pulseLoop.start();

    Animated.timing(progress, {
      toValue: 1,
      duration: 3000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver,
    }).start();

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver,
        }),
      ]),
    );
    floatLoop.start();

    return () => {
      pulseLoop.stop();
      floatLoop.stop();
    };
  }, [float, progress, pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.98, 1.055],
  });
  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [3, -4],
  });
  const wordsOpacity = progress.interpolate({
    inputRange: [0, 0.16, 0.85, 1],
    outputRange: [0, 1, 1, 0.92],
  });
  const wordsY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 0],
  });

  return (
    <PremiumBackground>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Animated.View
          className="w-[244px] h-[244px] items-center justify-center"
          style={{ transform: [{ translateY }, { scale }] }}
        >
          <LinearGradient
            colors={["#FFFFFF", "#B98A2F", "#B30C3D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 232,
              height: 232,
              borderRadius: 38,
              padding: 1.5,
              shadowColor: "#E5092F",
              shadowOpacity: 0.3,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 12 },
            }}
          >
            <View
              className="rounded-[34px] overflow-hidden bg-[#0D0002] border border-white/[.08] items-center justify-center"
              style={{ width: 229, height: 229 }}
            >
              <Image
                source={destinyOneLogo}
                resizeMode="contain"
                style={{
                  width: 229,
                  height: 229,
                  backgroundColor: "transparent",
                }}
              />
            </View>
          </LinearGradient>
        </Animated.View>

        <Text className="font-poppins-bold text-[30px] tracking-[.4px] text-[#2B1A1E] mt-[22px]">
          Destiny<Text className="text-[#B98A2F]">One</Text>
        </Text>

        <View className="items-center w-[88%] max-w-[420px] mt-[18px] px-[18px] py-3.5 rounded-[22px] bg-white/[.62] border border-[rgba(184,132,98,.30)]">
          <Text className="font-satisfy text-[26px] text-[#B30C3D]">
            For something real.
          </Text>
          <Animated.Text
            className="font-poppins-bold text-[15px] leading-[22px] text-[#7C0015] mt-2 text-center tracking-[.15px]"
            style={{
              opacity: wordsOpacity,
              transform: [{ translateY: wordsY }],
            }}
          >
            Slow down. Choose better. Meet with intention.
          </Animated.Text>
          <Text className="font-poppins-regular text-[13.5px] text-[#76686C] mt-[7px] text-center">
            Thoughtful dating, made personal.
          </Text>

          <View className="flex-row items-center gap-2 mt-[18px] px-[13px] py-2 rounded-[20px] bg-white/[.82] border border-[#F4D170] flex-nowrap">
            <View className="w-1 h-1 rounded-[2px] bg-[#B98A2F]" />
            <Text
              numberOfLines={1}
              className="font-poppins-semibold text-[8px] tracking-[1.25px] text-[#2B1A1E]"
            >
              VERIFIED
            </Text>
            <View className="w-1 h-1 rounded-[2px] bg-[#B98A2F]" />
            <Text
              numberOfLines={1}
              className="font-poppins-semibold text-[8px] tracking-[1.25px] text-[#2B1A1E]"
            >
              PRIVATE
            </Text>
            <View className="w-1 h-1 rounded-[2px] bg-[#B98A2F]" />
            <Text
              numberOfLines={1}
              className="font-poppins-semibold text-[8px] tracking-[1.25px] text-[#2B1A1E]"
            >
              INTENTIONAL
            </Text>
          </View>
        </View>

        <View className="absolute bottom-[105px] w-[172px] h-1 rounded overflow-hidden bg-[#E9D9D0]">
          <Animated.View
            className="w-full h-full rounded bg-[#B30C3D]"
            style={{
              transform: [{ scaleX: progress }],
              transformOrigin: "left",
            }}
          />
        </View>
        <Text className="font-poppins-bold text-[10px] tracking-[2px] text-[#7C0015] absolute bottom-[94px]">
          OPENING DESTINYONE
        </Text>
      </View>
    </PremiumBackground>
  );
}

/* =========================================================
   WELCOME SCREEN
   ========================================================= */

export function WelcomeScreen({
  onNext,
  onLogin,
}: {
  onNext: () => void;
  onLogin: () => void;
}) {
  return (
    <PremiumBackground>
      <SafeAreaView style={shared.safe}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="pt-2 flex-row items-center">
          <Brand small />
          <View className="ml-auto flex-row items-center gap-1.5 px-2.5 py-[7px] rounded-[20px] bg-white/[.55] border border-[rgba(229,9,47,.28)]">
            <View className="w-1.5 h-1.5 rounded-[3px] bg-[#B30C3D]" />
            <Text className="font-poppins-semibold text-[9px] text-[#2B1A1E]">
              For something real
            </Text>
          </View>
        </View>

        <View className="h-[285px] justify-center">
          <View
            className="absolute left-[78px] top-[45px]"
            style={{ transform: [{ rotate: "-15deg" }] }}
          >
            <Text
              style={{
                fontSize: 25,
                color: "#D45B7A",
                textShadowColor: "rgba(229,9,47,.28)",
                textShadowRadius: 8,
              }}
            >
              ♥
            </Text>
          </View>
          <PremiumSparkle />
          <View
            className="absolute w-[142px] h-[190px] rounded-[70px] overflow-hidden border-2 border-[rgba(255,110,128,.70)] left-[25px]"
            style={{
              transform: [{ rotate: "-8deg" }],
              shadowColor: "#E5092F",
              shadowOpacity: 0.28,
              shadowRadius: 22,
              shadowOffset: { width: 0, height: 0 },
            }}
          >
            <Image
              source={{ uri: matches[1]!.photo }}
              resizeMode="cover"
              style={{ width: "100%", height: "100%" }}
            />
          </View>
          <View
            className="absolute w-[142px] h-[190px] rounded-[70px] overflow-hidden border-2 border-[rgba(255,110,128,.70)] right-[25px] top-[55px]"
            style={{
              transform: [{ rotate: "8deg" }],
              shadowColor: "#E5092F",
              shadowOpacity: 0.28,
              shadowRadius: 22,
              shadowOffset: { width: 0, height: 0 },
            }}
          >
            <Image
              source={{ uri: matches[0]!.photo }}
              resizeMode="cover"
              style={{ width: "100%", height: "100%" }}
            />
          </View>
          <View
            className="absolute self-center items-center justify-center"
            style={{
              width: 76,
              height: 76,
              backgroundColor: "transparent",
              shadowColor: "transparent",
              shadowOpacity: 0,
              shadowRadius: 0,
              shadowOffset: { width: 0, height: 0 },
              elevation: 0,
            }}
          >
            <Image
              source={heartImage}
              resizeMode="contain"
              fadeDuration={0}
              style={{ width: 72, height: 72, backgroundColor: "transparent" }}
            />
          </View>
          <View className="absolute left-1 bottom-[38px] flex-row items-center gap-1.5 px-2.5 py-[7px] rounded-[20px] bg-[rgba(45,3,10,.94)] border border-[rgba(255,70,95,.55)]">
            <GlowIcon icon="heart" color="#FFFFFF" glow="#E5092F" size={24} />
            <Text className="font-poppins-semibold text-[9px] text-white">
              Family first
            </Text>
          </View>
        </View>

        <View className="gap-3.5">
          <View>
            <View className="flex-row items-center mb-2">
              <Text
                className="font-poppins-bold text-[13px] tracking-[2.5px]"
                style={{ color: "#B98A2F" }}
              >
                SERIOUS STARTS HERE
              </Text>
              <View
                style={{
                  width: 85,
                  height: 2,
                  marginLeft: 12,
                  backgroundColor: "#B30C3D",
                }}
              />
            </View>
            <Text
              className="font-poppins-bold text-[38px] leading-[43px]"
              style={{ color: "#2B1A1E" }}
            >
              Meet <Text style={{ color: "#2B1A1E" }}>someone</Text>{" "}
              <Text style={{ color: "#2B1A1E" }}>who</Text>{" "}
              <Text style={{ color: "#390006" }}>means</Text>{" "}
              <Text style={{ color: "#390006" }}>it.</Text>
            </Text>
            <Text
              className="font-poppins-regular text-[15px] leading-[22px] mt-2"
              style={{ color: "#76686C" }}
            >
              Intentional South Asian dating across the USA and Canada.
            </Text>
          </View>

          <View className="flex-row gap-[7px]">
            <TrustPoint
              icon="shield-checkmark"
              label="Verified"
              description="Real people. Real profiles."
              iconColor="#F4D170"
              glowColor="#E5092F"
            />
            <TrustPoint
              icon="heart"
              label="Intentional"
              description="Connections that matter."
              iconColor="#FFFFFF"
              glowColor="#E5092F"
            />
            <TrustPoint
              icon="lock-closed"
              label="Private"
              description="Your journey. Your space."
              iconColor="#FFFFFF"
              glowColor="#E5092F"
            />
          </View>

          <View className="gap-2.5 mt-1">
            <Pressable onPress={onNext} style={{ borderRadius: 32 }}>
              <LinearGradient
                colors={["#390006", "#7C0015", "#390006", "#210003"]}
                locations={[0, 0.45, 0.72, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  height: 58,
                  borderRadius: 32,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  borderWidth: 1.5,
                  borderColor: "rgba(255,60,80,.62)",
                  shadowColor: "#E5092F",
                  shadowOpacity: 0.58,
                  shadowRadius: 24,
                  shadowOffset: { width: 0, height: 9 },
                }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    borderWidth: 1.5,
                    borderColor: "rgba(255,255,255,.92)",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "transparent",
                    shadowColor: "#E5092F",
                    shadowOpacity: 0.65,
                    shadowRadius: 8,
                  }}
                >
                  <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
                </View>
                <Text className="font-poppins-bold text-[16px] text-white">
                  Start with intention
                </Text>
              </LinearGradient>
            </Pressable>
            <MemberLoginCard onPress={onLogin} />
          </View>
        </View>
      </ScrollView>
      </SafeAreaView>
    </PremiumBackground>
  );
}

/* =========================================================
   TRUST POINT (FIXED)
   ========================================================= */

function TrustPoint({
  icon,
  label,
  description,
  iconColor,
  glowColor,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  description: string;
  iconColor: string;
  glowColor: string;
}) {
  return (
    <View
      className="flex-1 rounded-[18px] bg-white/[.46] border border-[rgba(255,255,255,.70)] px-2.5 py-2.5"
      style={{
        shadowColor: "#B30C3D",
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
      }}
    >
      <View className="flex-row items-center gap-2 flex-nowrap">
        {/* 🚀 SIZE CHANGED: 42 → 32 (mobile par fit hoga) */}
        <GlowIcon icon={icon} color={iconColor} glow={glowColor} size={32} />

        <View className="flex-1">
          {/* 🚀 FIXED: numberOfLines={1} se label kabhi nahi tootega */}
          <Text
            numberOfLines={1}
            className="font-poppins-bold text-[10px] text-[#2B1A1E]"
          >
            {label}
          </Text>
          <Text className="font-poppins-regular text-[7.5px] leading-[11px] text-[#76686C] mt-[2px]">
            {description}
          </Text>
        </View>
      </View>
    </View>
  );
}

/* =========================================================
   GLOW ICON
   ========================================================= */

function GlowIcon({
  icon,
  color,
  glow,
  size,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  glow: string;
  size: number;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(35,0,7,.90)",
        borderWidth: 1.5,
        borderColor: "rgba(255,110,130,.72)",
        shadowColor: glow,
        shadowOpacity: 0.72,
        shadowRadius: 13,
        shadowOffset: { width: 0, height: 0 },
      }}
    >
      <LinearGradient
        colors={[
          "rgba(255,255,255,.22)",
          "rgba(229,9,47,.30)",
          "rgba(70,0,8,.30)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: size / 2,
        }}
      />
      <Ionicons name={icon} size={size * 0.48} color={color} />
    </View>
  );
}

/* =========================================================
   SPARKLE
   ========================================================= */

function PremiumSparkle() {
  return (
    <View
      className="absolute right-[26px] top-6 items-center justify-center"
      style={{
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "rgba(45,0,8,.92)",
        borderWidth: 1.5,
        borderColor: "rgba(255,105,125,.80)",
        shadowColor: "#E5092F",
        shadowOpacity: 0.7,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 0 },
      }}
    >
      <Ionicons name="sparkles" size={19} color="#FFFFFF" />
    </View>
  );
}
