import React, { useEffect, useState } from "react";
import {
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, shared } from "../../components";
import {
  MiniPremiumIcon,
  PremiumIcon,
} from "../../components/premium/PremiumIcon";
import type { Match } from "../../data";
import type { ChatMessage } from "../../storage";
import { colors } from "../../theme";
import {
  dateStyles,
  discoveryStyles,
  launchStyles,
  styles,
} from "../../theme/appStyles";
import {
  dateCategories,
  dateTimes,
  dateVenues,
  type DateVenue,
} from "./datePlannerData";

// 🚀 BACKGROUND IMAGE ADDED HERE
const backgroundImage = require("../../../assets/background.png");

export type DatePlanPreset = {
  id: string;
  name: string;
  kind?: string;
  city: string;
  area: string;
  price: string;
  vibe: string;
  icon: string;
};
export type DatePackageView = {
  id: string;
  title: string;
  tier: string;
  price: string;
  icon: keyof typeof Ionicons.glyphMap;
};
export type DateReservationMode = "live" | "demo" | "blocked";
export type DateReservationStatus =
  | "idle"
  | "processing"
  | "reserved"
  | "failed";
export type DateReservationQuote = {
  venueId: string;
  venueName: string;
  amountCents: number;
  currency: "usd";
  safetyPolicy: string;
  refundPolicy: string;
  providerLabel: string;
};
export type DateReservationInput = {
  venueId: string;
  venueName: string;
  amountCents: number;
  currency: "usd";
};
const formatReservationMoney = (amountCents: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amountCents / 100);
const reservationStatusCopy = (
  status: DateReservationStatus,
  quote: DateReservationQuote | null,
) =>
  status === "processing"
    ? "Preparing secure checkout…"
    : status === "reserved"
      ? "Your reservation request is ready."
      : status === "failed"
        ? "Reservation could not be created."
        : quote
          ? `Optional ${formatReservationMoney(quote.amountCents, quote.currency)} venue hold. No charge until you confirm.`
          : "Choose a venue first.";
const planStyles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 24, gap: 22 },
  intro: { fontFamily: "Poppins_600SemiBold", fontSize: 16, lineHeight: 23, color: "#2B1A1E" },
  step: { gap: 10 },
  stepTitle: { fontFamily: "Poppins_700Bold", fontSize: 18, color: "#2B1A1E" },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D9C7CC",
    backgroundColor: "#FFFDFC",
  },
  optionOn: { borderColor: "#7C0015", borderWidth: 2, backgroundColor: "#FBEFF2" },
  optionIcon: { fontSize: 26 },
  optionTitle: { fontFamily: "Poppins_700Bold", fontSize: 16, color: "#2B1A1E" },
  optionBody: { fontFamily: "Poppins_400Regular", fontSize: 14, lineHeight: 20, color: "#4A3A3E", marginTop: 2 },
  optionMeta: { fontFamily: "Poppins_600SemiBold", fontSize: 14, color: "#7A5A12", marginTop: 4 },
  timeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  time: {
    width: "48%",
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#D9C7CC",
    backgroundColor: "#FFFDFC",
    alignItems: "center",
  },
  timeOn: { backgroundColor: "#7C0015", borderColor: "#7C0015" },
  timeText: { fontFamily: "Poppins_600SemiBold", fontSize: 15, color: "#2B1A1E" },
  timeTextOn: { color: "#FFFFFF" },
  moreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },
  moreText: { fontFamily: "Poppins_700Bold", fontSize: 15, color: "#7C0015" },
  more: { gap: 16 },
  footer: {
    padding: 16,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "#E9D9D0",
    backgroundColor: "#FFFDFC",
  },
  pkgTitle: { fontFamily: "Poppins_700Bold", fontSize: 15, lineHeight: 20, color: "#2B1A1E" },
  pkgMeta: { fontFamily: "Poppins_700Bold", fontSize: 14, color: "#7A5A12", marginTop: 2 },
  chipText: { fontFamily: "Poppins_700Bold", fontSize: 14, color: "#2B1A1E" },
  previewLabel: { fontFamily: "Poppins_700Bold", fontSize: 12, letterSpacing: 0.8, color: "#7C0015" },
  summary: { fontFamily: "Poppins_600SemiBold", fontSize: 14, color: "#2B1A1E", textAlign: "center" },
});

export function DatePlannerScreen({
  match,
  preset,
  packages,
  reservationMode,
  onRequestApproximateLocation,
  onCheckWalletSupport,
  onReserve,
  onBack,
  onSend,
}: {
  match: Match;
  preset?: DatePlanPreset | null;
  packages: DatePackageView[];
  reservationMode: DateReservationMode;
  onRequestApproximateLocation: () => Promise<boolean>;
  onCheckWalletSupport: () => Promise<boolean>;
  onReserve: (input: DateReservationInput) => Promise<void>;
  onBack: () => void;
  onSend: (message: ChatMessage) => Promise<boolean>;
}) {
  const presetCategory = preset
    ? ["Restaurant", "Hotel", "Lounge"].includes(preset.kind ?? "")
      ? "Dinner"
      : preset.kind === "Cafe" || preset.kind === "Dessert"
        ? "Café"
        : preset.kind === "Park" || preset.kind === "Tourist"
          ? "Walk"
          : "Activity"
    : "Café";
  const presetVenue: DateVenue | undefined = preset
    ? {
        id: `market-${preset.id}`,
        name: preset.name,
        category: presetCategory,
        area: `${preset.area} · ${preset.city}`,
        price: preset.price,
        vibe: preset.vibe,
        icon: preset.icon,
      }
    : undefined;
  const plannerVenues = presetVenue ? [presetVenue, ...dateVenues] : dateVenues;
  const [category, setCategory] = useState(presetCategory);
  const [venueId, setVenueId] = useState(presetVenue?.id ?? "");
  const [time, setTime] = useState("");
  const [packageId, setPackageId] = useState(packages[0]?.id ?? "");
  const [useArea, setUseArea] = useState(false);
  const [safetyCheckIn, setSafetyCheckIn] = useState(true);
  const [sharePlan] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [reservationStatus, setReservationStatus] =
    useState<DateReservationStatus>("idle");
  const [paymentError, setPaymentError] = useState("");
  const [applePaySupported, setApplePaySupported] = useState(false);
  const venues = plannerVenues.filter((venue) => venue.category === category);
  const selectedVenue = plannerVenues.find((venue) => venue.id === venueId);
  const selectedPackage = packages.find((item) => item.id === packageId);
  const reservationQuote = selectedVenue
    ? {
        venueId: selectedVenue.id,
        venueName: selectedVenue.name,
        amountCents: 1000,
        currency: "usd" as const,
        safetyPolicy: "Public venue and private acceptance required.",
        refundPolicy: "No charge is finalized before confirmation.",
        providerLabel:
          reservationMode === "live"
            ? "Secure reservation provider"
            : "Frontend preview",
      }
    : null;
  useEffect(() => {
    if (Platform.OS !== "ios" || reservationMode !== "live") return;
    void onCheckWalletSupport()
      .then(setApplePaySupported)
      .catch(() => setApplePaySupported(false));
  }, [onCheckWalletSupport, reservationMode]);
  const selectCategory = (next: string) => {
    setCategory(next);
    setVenueId("");
  };
  const choosePackage = (item: DatePackageView) => {
    setPackageId(item.id);
    setReservationStatus("idle");
    setPaymentError("");
    const nextCategory =
      item.icon === "restaurant" ||
      item.icon === "wine" ||
      item.icon === "diamond"
        ? "Dinner"
        : item.icon === "color-palette"
          ? "Activity"
          : "Café";
    if (nextCategory !== category) {
      setCategory(nextCategory);
      setVenueId("");
    }
  };
  const enableArea = async () => {
    if (useArea) {
      setUseArea(false);
      return;
    }
    setLocationError("");
    try {
      const granted = await onRequestApproximateLocation();
      if (!granted) {
        setLocationError(
          "Approximate location permission is needed to find nearby date ideas.",
        );
        return;
      }
      setUseArea(true);
    } catch {
      setLocationError(
        "Could not find your approximate area. You can still choose a sample venue.",
      );
    }
  };
  const reserveDate = async () => {
    if (!selectedVenue || reservationStatus === "processing") return;
    setPaymentError("");
    setReservationStatus("processing");
    try {
      await onReserve({
        venueId: selectedVenue.id,
        venueName: selectedVenue.name,
        amountCents: reservationQuote?.amountCents ?? 1000,
        currency: "usd",
      });
      setReservationStatus("reserved");
    } catch (error) {
      setReservationStatus("idle");
      setPaymentError(
        error instanceof Error
          ? error.message
          : "Secure checkout could not be completed.",
      );
    }
  };
  const sendPlan = async () => {
    if (!selectedVenue || !time) return;
    await onSend({
      id: `date-${Date.now()}`,
      type: "date",
      date: {
        venue: selectedVenue.name,
        category: selectedVenue.category,
        area: useArea ? "Near your approximate area" : selectedVenue.area,
        time,
        safetyCheckIn,
        packageTitle: selectedPackage?.title,
        packageTier: selectedPackage?.tier,
        planStatus: "proposed",
      },
      createdAt: Date.now(),
      status: "sent",
    });
  };

  // 🚀 ROOT BACKGROUND REPLACED WITH IMAGEBACKGROUND
  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      style={{ flex: 1 }}
    >
      <SafeAreaView style={[shared.safe, { backgroundColor: "transparent" }]}>
        <View style={dateStyles.header}>
          <Pressable onPress={onBack} style={styles.backButton}>
            <PremiumIcon
              name="arrow-back"
              tone="dark"
              size={42}
              iconSize={20}
            />
          </Pressable>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.cardTitle}>Plan a date with {match.name}</Text>
            <Text style={styles.helper}>Suggest, don’t pressure</Text>
          </View>
        </View>
        <ScrollView
          contentContainerStyle={planStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={planStyles.intro}>
            Pick a place and a time. {match.name} can accept or suggest something else.
          </Text>

          <View style={planStyles.step}>
            <Text style={planStyles.stepTitle}>1. Pick a place</Text>
            {venues.map((venue) => {
              const on = venueId === venue.id;
              return (
                <Pressable
                  key={venue.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => {
                    setVenueId(venue.id);
                    setReservationStatus("idle");
                    setPaymentError("");
                  }}
                  style={[planStyles.option, on && planStyles.optionOn]}
                >
                  <Text style={planStyles.optionIcon}>{venue.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={planStyles.optionTitle}>{venue.name}</Text>
                    <Text style={planStyles.optionBody}>{venue.vibe}</Text>
                    <Text style={planStyles.optionMeta}>
                      {useArea ? "Near your area" : venue.area} · {venue.price}
                    </Text>
                  </View>
                  <Ionicons
                    name={on ? "checkmark-circle" : "ellipse-outline"}
                    size={26}
                    color={on ? "#7C0015" : "#5B4A4F"}
                  />
                </Pressable>
              );
            })}
          </View>

          <View style={planStyles.step}>
            <Text style={planStyles.stepTitle}>2. Pick a time</Text>
            <View style={planStyles.timeGrid}>
              {dateTimes.map((option) => {
                const on = time === option;
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    accessibilityState={{ selected: on }}
                    onPress={() => setTime(option)}
                    style={[planStyles.time, on && planStyles.timeOn]}
                  >
                    <Text style={[planStyles.timeText, on && planStyles.timeTextOn]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={planStyles.step}>
            <Text style={planStyles.stepTitle}>3. Safety</Text>
            <Pressable
              accessibilityRole="switch"
              accessibilityState={{ checked: safetyCheckIn }}
              onPress={() => setSafetyCheckIn((value) => !value)}
              style={planStyles.option}
            >
              <Ionicons name="shield-checkmark" size={26} color="#B98A2F" />
              <View style={{ flex: 1 }}>
                <Text style={planStyles.optionTitle}>Check in after the date</Text>
                <Text style={planStyles.optionBody}>
                  We remind you to confirm you are safe.
                </Text>
              </View>
              <Ionicons
                name={safetyCheckIn ? "toggle" : "toggle-outline"}
                size={32}
                color={safetyCheckIn ? "#7C0015" : "#5B4A4F"}
              />
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => setShowMore((value) => !value)}
            style={planStyles.moreButton}
          >
            <Text style={planStyles.moreText}>
              {showMore ? "Hide extra options" : "More options: date package, booking"}
            </Text>
            <Ionicons
              name={showMore ? "chevron-up" : "chevron-down"}
              size={18}
              color="#7C0015"
            />
          </Pressable>

          {showMore && (
            <View style={planStyles.more}>
              <Pressable
                onPress={() => void enableArea()}
                style={[dateStyles.areaButton, useArea && dateStyles.areaButtonOn]}
              >
                <PremiumIcon
                  name={useArea ? "location" : "location-outline"}
                  tone={useArea ? "gold" : "rose"}
                  size={44}
                  iconSize={20}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {useArea ? "Using your approximate area" : "Find ideas near me"}
                  </Text>
                  <Text style={styles.helper}>
                    Foreground location only · exact location never shared
                  </Text>
                </View>
              </Pressable>
              {!!locationError && <Text style={styles.formError}>{locationError}</Text>}

              <Text style={planStyles.stepTitle}>Date package</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 9 }}
              >
                {packages.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => choosePackage(item)}
                    style={[
                      dateStyles.packageSelect,
                      packageId === item.id && dateStyles.packageSelectOn,
                    ]}
                  >
                    <MiniPremiumIcon
                      name={item.icon}
                      tone={packageId === item.id ? "gold" : "rose"}
                      size={30}
                      iconSize={14}
                    />
                    <Text style={planStyles.pkgTitle}>{item.title}</Text>
                    <Text style={planStyles.pkgMeta}>{item.price}</Text>
                  </Pressable>
                ))}
              </ScrollView>

              <Text style={planStyles.stepTitle}>Type of date</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 9 }}
              >
                {dateCategories.map((item) => (
                  <Pressable
                    key={item.name}
                    onPress={() => selectCategory(item.name)}
                    style={[dateStyles.category, category === item.name && dateStyles.categoryOn]}
                  >
                    <MiniPremiumIcon
                      name={item.icon}
                      tone={category === item.name ? "gold" : "rose"}
                      size={30}
                      iconSize={14}
                    />
                    <Text style={planStyles.chipText}>{item.name}</Text>
                  </Pressable>
                ))}
              </ScrollView>

              <DatePlanPreview
                venue={selectedVenue}
                packageTitle={selectedPackage?.title}
                packageTier={selectedPackage?.tier}
                time={time}
                useArea={useArea}
                safetyCheckIn={safetyCheckIn}
                sharePlan={sharePlan}
              />
              <ReservationCheckout
                mode={reservationMode}
                venue={selectedVenue}
                quote={reservationQuote}
                status={reservationStatus}
                applePaySupported={applePaySupported}
                error={paymentError}
                onReserve={() => void reserveDate()}
              />
            </View>
          )}
        </ScrollView>
        <View style={planStyles.footer}>
          <Text style={planStyles.summary} numberOfLines={1}>
            {selectedVenue && time
              ? `${selectedVenue.name} · ${time}`
              : "Choose a place and a time to continue"}
          </Text>
          <Button
            disabled={!selectedVenue || !time}
            label={selectedVenue && time ? `Suggest to ${match.name}` : "Choose a place and time"}
            icon="send"
            onPress={sendPlan}
          />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

function DatePlanPreview({
  venue,
  packageTitle,
  packageTier,
  time,
  useArea,
  safetyCheckIn,
  sharePlan,
}: {
  venue?: (typeof dateVenues)[number];
  packageTitle?: string;
  packageTier?: string;
  time: string;
  useArea: boolean;
  safetyCheckIn: boolean;
  sharePlan: boolean;
}) {
  return (
    <View style={dateStyles.previewCard}>
      <View style={shared.row}>
        <PremiumIcon
          name="reader-outline"
          tone="gold"
          size={42}
          iconSize={19}
        />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.cardTitle}>Plan preview</Text>
          <Text style={styles.helper}>This is what gets sent in chat.</Text>
        </View>
      </View>
      <View style={dateStyles.previewLine}>
        <Text style={planStyles.previewLabel}>Package</Text>
        <Text style={dateStyles.previewValue}>
          {packageTitle
            ? `${packageTitle}${packageTier ? ` · ${packageTier}` : ""}`
            : "Choose a package"}
        </Text>
      </View>
      <View style={dateStyles.previewLine}>
        <Text style={planStyles.previewLabel}>Place</Text>
        <Text style={dateStyles.previewValue}>
          {venue?.name ?? "Choose a curated idea"}
        </Text>
      </View>
      <View style={dateStyles.previewLine}>
        <Text style={planStyles.previewLabel}>Area</Text>
        <Text style={dateStyles.previewValue}>
          {venue ? (useArea ? "Near your approximate area" : venue.area) : "—"}
        </Text>
      </View>
      <View style={dateStyles.previewLine}>
        <Text style={planStyles.previewLabel}>Time</Text>
        <Text style={dateStyles.previewValue}>{time || "Pick a time"}</Text>
      </View>
      <View style={dateStyles.previewFlags}>
        <View style={dateStyles.previewFlag}>
          <MiniPremiumIcon
            name="shield-checkmark"
            tone="gold"
            size={24}
            iconSize={11}
          />
          <Text style={dateStyles.previewFlagText}>
            {safetyCheckIn ? "Check-in on" : "Check-in off"}
          </Text>
        </View>
        {sharePlan && (
          <View style={dateStyles.previewFlag}>
            <MiniPremiumIcon
              name="share-social"
              tone="rose"
              size={24}
              iconSize={11}
            />
            <Text style={dateStyles.previewFlagText}>
              Trusted contact ready
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function ReservationCheckout({
  mode,
  venue,
  quote,
  status,
  applePaySupported,
  error,
  onReserve,
}: {
  mode: DateReservationMode;
  venue?: (typeof dateVenues)[number];
  quote: DateReservationQuote | null;
  status: DateReservationStatus;
  applePaySupported: boolean;
  error: string;
  onReserve: () => void;
}) {
  if (!venue || !quote) return null;
  const useApplePay =
    Platform.OS === "ios" && mode === "live" && applePaySupported;
  const checkoutBlocked = mode === "blocked";
  const steps = [
    {
      label: "Review",
      body: "Confirm venue and hold terms.",
      status: status === "idle" ? "active" : "done",
    },
    {
      label: "Secure hold",
      body: "Create the provider reservation.",
      status:
        status === "processing"
          ? "active"
          : status === "reserved"
            ? "done"
            : "pending",
    },
    {
      label: "Confirmed",
      body: "Show the final reservation result.",
      status: status === "reserved" ? "done" : "pending",
    },
  ] as const;
  return (
    <View style={launchStyles.checkoutCard}>
      <View style={shared.row}>
        <PremiumIcon name="wallet" tone="gold" size={44} iconSize={20} />
        <View style={{ flex: 1, marginLeft: 11 }}>
          <Text style={styles.cardTitle}>Easy reservation</Text>
          <Text style={styles.helper}>
            {reservationStatusCopy(status, quote)}
          </Text>
        </View>
        {status === "reserved" && (
          <MiniPremiumIcon
            name="checkmark-circle"
            tone="gold"
            size={34}
            iconSize={16}
          />
        )}
      </View>
      <View style={dateStyles.reservationSteps}>
        {steps.map((step) => (
          <View key={step.label} style={dateStyles.reservationStep}>
            <View
              style={[
                dateStyles.reservationDot,
                step.status === "done" && dateStyles.reservationDotDone,
                step.status === "active" && dateStyles.reservationDotActive,
              ]}
            />
            <Text
              style={[
                dateStyles.reservationStepTitle,
                step.status === "active" && { color: colors.ivory },
              ]}
            >
              {step.label}
            </Text>
            <Text style={dateStyles.reservationStepBody}>{step.body}</Text>
          </View>
        ))}
      </View>
      <View style={dateStyles.reservationPolicy}>
        <ReservationPolicyRow
          icon="shield-checkmark"
          text={quote.safetyPolicy}
        />
        <ReservationPolicyRow icon="refresh-circle" text={quote.refundPolicy} />
        <ReservationPolicyRow
          icon="card"
          text={`${quote.providerLabel} · quote expires in 12 min`}
        />
      </View>
      {status === "reserved" ? (
        <View style={launchStyles.reservedPill}>
          <MiniPremiumIcon
            name="checkmark"
            tone="gold"
            size={24}
            iconSize={11}
          />
          <Text style={launchStyles.reservedText}>
            {mode === "live"
              ? "Reservation request created securely."
              : "Reservation demo saved on this device."}
          </Text>
        </View>
      ) : useApplePay ? (
        <Button
          label={`Reserve with Apple Pay · ${formatReservationMoney(quote.amountCents, quote.currency)}`}
          icon="logo-apple"
          onPress={onReserve}
        />
      ) : (
        <Button
          label={
            checkoutBlocked
              ? "Reservation connection required"
              : status === "processing"
                ? "Preparing secure checkout…"
                : mode === "live"
                  ? `Reserve securely · ${formatReservationMoney(quote.amountCents, quote.currency)}`
                  : `Try reservation demo · ${formatReservationMoney(quote.amountCents, quote.currency)}`
          }
          disabled={status === "processing" || checkoutBlocked}
          icon="wallet-outline"
          onPress={onReserve}
        />
      )}
      {!!error && <Text style={styles.formError}>{error}</Text>}
      <Text style={launchStyles.paymentFine}>
        Apple Pay is for real-world venue reservations. Plus and gift coins use
        Apple/Google in-app billing so purchases remain restorable and
        store-compliant.
      </Text>
    </View>
  );
}

function ReservationPolicyRow({
  icon,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <MiniPremiumIcon name={icon} tone="gold" size={26} iconSize={12} />
      <Text style={[styles.helper, { flex: 1 }]}>{text}</Text>
    </View>
  );
}

