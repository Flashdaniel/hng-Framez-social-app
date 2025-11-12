import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TabKey = "home" | "post" | "profile";

interface TabConfig {
  key: TabKey;
  label: string;
  icon: (isActive: boolean) => ReactNode;
}

interface NavigationProps {
  activeTab?: TabKey;
  onTabPress?: (tab: TabKey) => void;
}

const TABS: TabConfig[] = [
  {
    key: "home",
    label: "Home",
    icon: (isActive: boolean) => (
      <Ionicons
        name={isActive ? "home" : "home-outline"}
        size={22}
        color={isActive ? "#146C94" : "#9CA3AF"}
      />
    ),
  },
  {
    key: "post",
    label: "Post",
    icon: (isActive: boolean) => (
      <Ionicons
        name={isActive ? "add-circle" : "add-circle-outline"}
        size={22}
        color={isActive ? "#146C94" : "#9CA3AF"}
      />
    ),
  },
  {
    key: "profile",
    label: "Profile",
    icon: (isActive: boolean) => (
      <Ionicons
        name={isActive ? "person" : "person-outline"}
        size={22}
        color={isActive ? "#146C94" : "#9CA3AF"}
      />
    ),
  },
];

export default function Navigation({ activeTab, onTabPress }: NavigationProps) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <Pressable
            key={tab.key}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onTabPress?.(tab.key)}
            android_ripple={{ color: "rgba(20,108,148,0.1)", borderless: false }}
          >
            <View style={styles.iconWrapper}>
              {tab.icon(isActive)}
              {isActive && (
                <View style={styles.activeDot} testID={`${tab.key}-active-indicator`} />
              )}
            </View>
            <Text style={[styles.label, isActive && styles.activeLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "rgba(20,108,148,0.1)",
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  activeTab: {
    borderRadius: 12,
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  activeDot: {
    position: "absolute",
    bottom: -6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#146C94",
  },
  label: {
    fontSize: 12,
    color: "#3A3A3A",
    marginTop: 4,
  },
  activeLabel: {
    color: "#146C94",
    fontWeight: "600",
  },
});


