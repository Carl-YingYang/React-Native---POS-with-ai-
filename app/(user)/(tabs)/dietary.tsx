import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { JSX, useEffect, useState } from "react";
import {
  Animated,
  Dimensions,
  LayoutAnimation,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";

// --- THEME ---
const THEME_COLOR = "#4B0082"; // Indigo (User's choice)
const THEME_LIGHT = "#6A0DAD"; // Lighter shade for gradients/accents
const BG_COLOR = "#F8F9FE"; // Mas malinis na white-blueish background
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1A1A1A";
const TEXT_GRAY = "#8E8E93";
const SKELETON_BG = "#E1E9EE";

// --- Screen Dimensions ---
const { width } = Dimensions.get("window");

if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

// --- Interfaces ---
type IoniconName = keyof typeof Ionicons.glyphMap;

interface Macro {
  id: string;
  label: string;
  value: string; // e.g. "95g"
  numericValue: number; // Added for progress bar calculation
  totalGoal: number;    // Added for progress bar calculation
  icon: IoniconName;
  color: string;
}

interface Meal {
  id: string;
  name: string;
  calories: number;
  time: string;
  icon: string; // Emoji or Icon name
}

interface WeeklyDay {
  day: string;
  calories: number;
}

// --- MOCK DATA ---
const MOCK_MACROS: Macro[] = [
  { id: "1", label: "Protein", value: "95g", numericValue: 95, totalGoal: 150, icon: "fish-outline", color: "#FF6B6B" }, // Red/Orange
  { id: "2", label: "Carbs", value: "210g", numericValue: 210, totalGoal: 300, icon: "leaf-outline", color: "#4ECDC4" }, // Teal
  { id: "3", label: "Fats", value: "60g", numericValue: 60, totalGoal: 80, icon: "water-outline", color: "#FFD93D" }, // Yellow
];

const MOCK_MEALS: Meal[] = [
  { id: "1", name: "Grilled Chicken Salad", calories: 350, time: "Recommended for Breakfast", icon: "🥗" },
  { id: "2", name: "Spicy Tacos", calories: 420, time: "Lunch • 12:15 PM", icon: "🌮" },
  { id: "3", name: "Milk Tea", calories: 180, time: "Snack • 3:00 PM", icon: "🧋" },
  { id: "4", name: "Pepperoni Pizza", calories: 560, time: "Dinner • 7:00 PM", icon: "🍕" },
];

const MOCK_WEEKLY_DATA: WeeklyDay[] = [
  { day: "M", calories: 1800 },
  { day: "T", calories: 2000 },
  { day: "W", calories: 2200 },
  { day: "T", calories: 1950 },
  { day: "F", calories: 2100 },
  { day: "S", calories: 1700 },
  { day: "S", calories: 1850 },
];

// --- Components ---
const SkeletonLoader = ({ style }: { style: object }) => (
  <View style={[styles.skeleton, style]} />
);

const MacroProgressBar = ({ value, total, color }: { value: number; total: number; color: string }) => {
  const percentage = Math.min((value / total) * 100, 100);
  return (
    <View style={styles.macroProgressBg}>
      <View style={[styles.macroProgressFill, { width: `${percentage}%`, backgroundColor: color }]} />
    </View>
  );
};

export default function DietaryTrackerScreen(): JSX.Element {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  const [consumedCalories, setConsumedCalories] = useState(0);
  const [dailyGoal, setDailyGoal] = useState(2200);
  const [macros, setMacros] = useState<Macro[]>([]);
  const [recentMeals, setRecentMeals] = useState<Meal[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyDay[]>([]);
  const [aiInsight, setAiInsight] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setConsumedCalories(1450); // Changed slightly to show "Left" logic
      setDailyGoal(2200);
      setMacros(MOCK_MACROS);
      setRecentMeals(MOCK_MEALS);
      setWeeklyData(MOCK_WEEKLY_DATA);
      setAiInsight("Low on protein? Add 100g of Chicken Breast to hit your goal.");

      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setIsLoading(false);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    };

    loadData();
  }, []);

  // Calculations
  const caloriesLeft = dailyGoal - consumedCalories;
  const progress = dailyGoal > 0 ? consumedCalories / dailyGoal : 0;
  const maxCalories = Math.max(...weeklyData.map((d) => d.calories), dailyGoal);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      {/* Header Section */}
      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.greetingText}>Good Morning,</Text>
          <Text style={styles.userNameText}>Carl 👋</Text>
        </View>
        <TouchableOpacity 
            style={styles.settingsBtn} 
            onPress={() => router.push("/(user)/subscreens/dietary-settings")}
        >
            <Ionicons name="settings-outline" size={22} color={TEXT_DARK} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
        overScrollMode="never"
      >
        
        {/* --- MAIN HERO CARD (The Purple Card) --- */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: isLoading ? 0.95 : 1 }] }}>
            <View style={styles.heroCard}>
                {/* Background Shapes for design */}
                <View style={styles.heroCircle1} />
                <View style={styles.heroCircle2} />

                {isLoading ? (
                    <View style={{ alignItems: 'center', padding: 20 }}>
                        <SkeletonLoader style={{ height: 40, width: 150, marginBottom: 10, backgroundColor: 'rgba(255,255,255,0.3)' }} />
                        <SkeletonLoader style={{ height: 20, width: 200, backgroundColor: 'rgba(255,255,255,0.2)' }} />
                    </View>
                ) : (
                    <View style={styles.heroContent}>
                        <View style={styles.heroHeaderRow}>
                            <Text style={styles.heroTitle}>Daily Calories</Text>
                            <Ionicons name="flame" size={20} color="#FFD93D" />
                        </View>

                        <View style={styles.heroMainStats}>
                            <Text style={styles.heroBigNumber}>{caloriesLeft}</Text>
                            <Text style={styles.heroSubUnit}>KCAL LEFT</Text>
                        </View>

                        {/* Custom Progress Bar inside Card */}
                        <View style={styles.heroProgressContainer}>
                            <View style={styles.heroProgressBarBg}>
                                <View style={[styles.heroProgressBarFill, { width: `${progress * 100}%` }]} />
                            </View>
                            <View style={styles.heroProgressLabels}>
                                <Text style={styles.heroProgressText}>Eaten: {consumedCalories}</Text>
                                <Text style={styles.heroProgressText}>Goal: {dailyGoal}</Text>
                            </View>
                        </View>
                    </View>
                )}
            </View>
        </Animated.View>

        {/* --- MACROS ROW --- */}
        <Animated.View style={{ opacity: fadeAnim }}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Macronutrients</Text>
                <Ionicons name="ellipsis-horizontal" size={20} color={TEXT_GRAY} />
            </View>
            
            <View style={styles.macroRow}>
            {isLoading
                ? [1, 2, 3].map((i) => <SkeletonLoader key={i} style={[styles.macroCard, styles.skeleton]} />)
                : macros.map((item) => (
                    <View key={item.id} style={styles.macroCard}>
                        <View style={styles.macroHeader}>
                            <Text style={styles.macroLabel}>{item.label}</Text>
                            {/* <Ionicons name={item.icon} size={16} color={item.color} /> */}
                        </View>
                        <View style={styles.macroBody}>
                            <Text style={styles.macroValue}>{item.value}</Text>
                            <Text style={styles.macroTotal}>/ {item.totalGoal}g</Text>
                        </View>
                        <MacroProgressBar 
                            value={item.numericValue} 
                            total={item.totalGoal} 
                            color={item.color} 
                        />
                    </View>
                ))}
            </View>
        </Animated.View>

        {/* --- AI INSIGHT (Styled as a Banner) --- */}
        <Animated.View style={{ opacity: fadeAnim }}>
            <TouchableOpacity
                activeOpacity={0.9}
                style={styles.aiBanner}
                onPress={() => router.push("../../subscreens/ai-chat")}
                disabled={isLoading}
            >
                {isLoading ? (
                    <SkeletonLoader style={{ height: 20, width: '100%' }} />
                ) : (
                    <>
                        <View style={styles.aiIconContainer}>
                            <Ionicons name="sparkles" size={18} color="#fff" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.aiTitle}>AI Insight</Text>
                            <Text style={styles.aiText} numberOfLines={2}>{aiInsight}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={THEME_COLOR} />
                    </>
                )}
            </TouchableOpacity>
        </Animated.View>

        {/* --- MEALS LIST --- */}
        <Animated.View style={{ opacity: fadeAnim }}>
            <View style={[styles.sectionHeader, { marginTop: 10 }]}>
                <Text style={styles.sectionTitle}>Planned Meals</Text>
                <TouchableOpacity onPress={() => router.push("/(user)/subscreens/manual-meal-entry")}>
                    <Text style={styles.viewAllText}>View all</Text>
                </TouchableOpacity>
            </View>

            {isLoading ? (
                 [1, 2].map((i) => <SkeletonLoader key={i} style={{ height: 70, borderRadius: 16, marginBottom: 12 }} />)
            ) : (
                recentMeals.map((item) => (
                    <View key={item.id} style={styles.mealCard}>
                        {/* Icon Placeholder */}
                        <View style={styles.mealIconBox}>
                            <Text style={{ fontSize: 22 }}>{item.icon}</Text>
                        </View>
                        
                        {/* Details */}
                        <View style={styles.mealDetails}>
                            <Text style={styles.mealName}>{item.name}</Text>
                            <Text style={styles.mealTime}>{item.time}</Text>
                        </View>

                        {/* Add Button / Calories */}
                        <View style={{ alignItems: 'flex-end' }}>
                             <Text style={styles.mealCalories}>{item.calories} kcal</Text>
                             <TouchableOpacity style={styles.mealAddBtn}>
                                <Ionicons name="add" size={16} color={THEME_COLOR} />
                             </TouchableOpacity>
                        </View>
                    </View>
                ))
            )}
        </Animated.View>

      </ScrollView>

      {/* --- FLOATING ACTION BUTTON --- */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => router.push("/(user)/subscreens/add-meal")}
      >
        <Ionicons name="scan-outline" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  skeleton: { backgroundColor: SKELETON_BG, borderRadius: 8 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },

  // Header
  headerContainer: {
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight! + 10 : 60,
    marginBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingText: { fontSize: 14, color: TEXT_GRAY, fontWeight: '500' },
  userNameText: { fontSize: 24, color: TEXT_DARK, fontWeight: '800' },
  settingsBtn: { 
    padding: 8, 
    backgroundColor: '#fff', 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0'
  },

  // Hero Card (The Purple One)
  heroCard: {
    backgroundColor: THEME_COLOR,
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
    height: 200, // Fixed height for consistency
    justifyContent: 'space-between',
    shadowColor: THEME_COLOR,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 24,
  },
  heroCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  heroCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  heroContent: { flex: 1, justifyContent: 'space-between' },
  heroHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroTitle: { color: 'rgba(255,255,255,0.8)', fontSize: 16, fontWeight: '600' },
  heroMainStats: { marginTop: 10 },
  heroBigNumber: { fontSize: 42, color: '#fff', fontWeight: '800', letterSpacing: -1 },
  heroSubUnit: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: '700', marginTop: -4 },
  heroProgressContainer: { marginTop: 15 },
  heroProgressBarBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden' },
  heroProgressBarFill: { height: '100%', backgroundColor: '#fff', borderRadius: 4 },
  heroProgressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  heroProgressText: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600' },

  // Section Headers
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: TEXT_DARK },
  viewAllText: { fontSize: 13, color: THEME_COLOR, fontWeight: '600' },

  // Macros
  macroRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  macroCard: {
    width: '31%',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  macroHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  macroLabel: { fontSize: 13, color: TEXT_DARK, fontWeight: '600' },
  macroBody: { marginBottom: 8 },
  macroValue: { fontSize: 16, fontWeight: '700', color: TEXT_DARK },
  macroTotal: { fontSize: 11, color: TEXT_GRAY },
  macroProgressBg: { height: 4, backgroundColor: '#F0F0F0', borderRadius: 2, overflow: 'hidden' },
  macroProgressFill: { height: '100%', borderRadius: 2 },

  // AI Banner
  aiBanner: {
    backgroundColor: '#F4F0F9', // Very light purple
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(75, 0, 130, 0.05)',
  },
  aiIconContainer: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: THEME_COLOR,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  aiTitle: { fontSize: 12, fontWeight: '700', color: THEME_COLOR, marginBottom: 2 },
  aiText: { fontSize: 13, color: '#555', lineHeight: 18 },

  // Meals
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  mealIconBox: {
    width: 48, height: 48,
    backgroundColor: '#F8F9FA',
    borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  mealDetails: { flex: 1 },
  mealName: { fontSize: 15, fontWeight: '700', color: TEXT_DARK, marginBottom: 4 },
  mealTime: { fontSize: 12, color: TEXT_GRAY },
  mealCalories: { fontSize: 12, fontWeight: '600', color: TEXT_DARK, marginBottom: 4 },
  mealAddBtn: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#F4F0F9',
    justifyContent: 'center', alignItems: 'center',
  },

  // Weekly Chart
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    paddingTop: 30,
  },
  chartCol: { alignItems: 'center', flex: 1 },
  chartBar: { width: 12, borderRadius: 6, marginBottom: 8 },
  chartLabel: { fontSize: 11, fontWeight: '600' },

  // FAB
  fab: {
    position: "absolute",
    bottom: 30,
    alignSelf: 'center', // Center floating button
    backgroundColor: THEME_COLOR, // Use defined theme color
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: THEME_COLOR,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
});