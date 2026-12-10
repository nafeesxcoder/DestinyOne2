import React from "react";
import { Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

import type { ExperienceMode } from "../../domain/coupleMode";
import type { Screen } from "../../app/navigation/types";
import { homeCleanStyles } from "../../theme/appStyles";

// Wide web layouts get a left rail instead of the floating bottom dock.
export const DESKTOP_NAV_MIN_WIDTH = 980;
export const DESKTOP_RAIL_WIDTH = 226;

type RailItem = { label: string; screen: Screen; icon: keyof typeof Ionicons.glyphMap };

const seekingItems: RailItem[] = [
  { label: "Home", screen: "home" as Screen, icon: "home" },
  { label: "Discover", screen: "explore" as Screen, icon: "compass" },
  { label: "Matches", screen: "likes" as Screen, icon: "heart" },
  { label: "Chat", screen: "chats" as Screen, icon: "chatbubble-ellipses" },
  { label: "Dates", screen: "events" as Screen, icon: "calendar" },
  { label: "Gifts", screen: "gifts" as Screen, icon: "gift" },
  { label: "Passport", screen: "alignment" as Screen, icon: "finger-print" },
  { label: "Executive", screen: "executive" as Screen, icon: "briefcase" },
  { label: "Premium", screen: "pricing" as Screen, icon: "diamond" },
];

const coupleItems: RailItem[] = [
  { label: "Together", screen: "home" as Screen, icon: "heart" },
  { label: "Gifts", screen: "gifts" as Screen, icon: "gift" },
  { label: "Search", screen: "search" as Screen, icon: "search" },
  { label: "Chat", screen: "chats" as Screen, icon: "chatbubble" },
  { label: "Profile", screen: "profile" as Screen, icon: "person" },
];

// Screens that show the rail on wide layouts (every main tab).
const railScreens = new Set<string>([
  "home", "explore", "likes", "chats", "events", "gifts", "alignment",
  "executive", "pricing", "profile", "search",
]);

function GlowIcon({ icon, size = 36, glowColor = "#E5092F" }: { icon: keyof typeof Ionicons.glyphMap; size?: number; glowColor?: string }) {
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
        shadowColor: glowColor,
        shadowOpacity: 0.72,
        shadowRadius: 13,
        shadowOffset: { width: 0, height: 0 },
        elevation: 5,
      }}
    >
      <LinearGradient
        colors={["rgba(255,255,255,.22)", "rgba(229,9,47,.30)", "rgba(70,0,8,.30)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: "absolute", width: "100%", height: "100%", borderRadius: size / 2 }}
      />
      <Ionicons name={icon} size={size * 0.48} color="#FFFFFF" />
    </View>
  );
}

function DesktopRail({ active, navigate, mode }: { active: Screen; navigate: (screen: Screen) => void; mode: ExperienceMode }) {
  const items = mode === "couple" ? coupleItems : seekingItems;
  return (
    <ScrollView style={[homeCleanStyles.desktopRail, { flexGrow: 0, flexShrink: 0 }]} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
      <View style={homeCleanStyles.railBrand}>
        <GlowIcon icon="heart-outline" size={48} />
        <Text style={homeCleanStyles.railLogo}>
          DESTINY<Text style={homeCleanStyles.brandOne}>ONE</Text>
        </Text>
        <Text style={homeCleanStyles.railTag}>
          Meaningful connections.{"\n"}Extraordinary futures.
        </Text>
        <View style={homeCleanStyles.railGoldLine} />
      </View>
      <View style={homeCleanStyles.railNav}>
        {items.map((item) => {
          const on = active === item.screen || (item.screen === "chats" && active === ("chat" as Screen));
          const badge = item.label === "Matches" ? 10 : item.label === "Chat" ? 5 : null;
          return (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => navigate(item.screen)}
              style={[homeCleanStyles.railItem, on && homeCleanStyles.railItemOn]}
            >
              {on && (
                <LinearGradient
                  pointerEvents="none"
                  colors={["#2B1A1E", "#7C0015", "#B30C3D"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={homeCleanStyles.railItemFill}
                />
              )}
              <GlowIcon icon={item.icon} size={31} />
              <Text style={[homeCleanStyles.railItemText, on && homeCleanStyles.railItemTextOn]}>{item.label}</Text>
              {badge !== null && (
                <View style={homeCleanStyles.railBadge}>
                  <Text style={homeCleanStyles.railBadgeText}>{badge}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
      <Pressable onPress={() => navigate("pricing" as Screen)} style={homeCleanStyles.premiumRailCard}>
        <GlowIcon icon="diamond" size={54} glowColor="#B98A2F" />
        <Text style={homeCleanStyles.premiumRailTitle}>DESTINYONE PREMIUM</Text>
        <Text style={homeCleanStyles.premiumRailBody}>Exclusive features and intentional connections.</Text>
        <View style={homeCleanStyles.upgradePill}>
          <LinearGradient
            pointerEvents="none"
            colors={["#2B1A1E", "#7C0015", "#B30C3D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={homeCleanStyles.upgradeFill}
          />
          <View pointerEvents="none" style={homeCleanStyles.upgradeShine} />
          <Text style={homeCleanStyles.upgradeText}>UPGRADE NOW</Text>
          <Ionicons name="arrow-forward" size={14} color="#FFFDFC" />
        </View>
      </Pressable>
      <View style={homeCleanStyles.railQuote}>
        <Text style={homeCleanStyles.quoteMark}>“</Text>
        <Text style={homeCleanStyles.quoteText}>The right conversation today can change your tomorrow.</Text>
        <Text style={homeCleanStyles.quoteBy}>— DestinyOne ♥</Text>
      </View>
    </ScrollView>
  );
}

// One layout for every main screen: rail on the left when wide, full width otherwise.
// The tree shape stays the same either way, so screens are not remounted on resize.
export function DesktopShell({
  screen,
  navigate,
  mode = "seeking",
  children,
}: {
  screen: Screen;
  navigate: (screen: Screen) => void;
  mode?: ExperienceMode;
  children: React.ReactNode;
}) {
  const { width } = useWindowDimensions();
  const showRail = width >= DESKTOP_NAV_MIN_WIDTH && railScreens.has(screen);
  return (
    <View style={{ flex: 1, flexDirection: showRail ? "row" : "column" }}>
      {showRail ? <DesktopRail active={screen} navigate={navigate} mode={mode} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>{children}</View>
    </View>
  );
}
