import { useAuth } from "@/components/contexts/Authentication";
import Navigation from "@/components/Navigation";
import { supabase } from "@/supabase";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

interface UserProfileData {
  username: string;
  email: string;
  location: string;
  status: boolean;
  bio?: string;
  phone?: string;
  created_at?: string;
}

export default function UserProfile() {
  const { user: authUser } = useAuth();
  const [profileData, setProfileData] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authUser?.email) {
      fetchUserProfile();
    }
  }, [authUser]);

  async function fetchUserProfile() {
    if (!authUser?.email) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("user_profile")
        .select("*")
        .eq("email", authUser.email)
        .single();

      if (error) {
        console.error("Error fetching user profile:", error);
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "Failed to load profile data",
        });
      } else if (data) {
        setProfileData(data);
      }
    } catch (error) {
      console.error("Error:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Failed to load profile data",
      });
    } finally {
      setLoading(false);
    }
  }

  const handleEditProfile = () => {
    // TODO: Navigate to edit profile screen
    console.log("Edit profile");
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        Toast.show({
          type: "error",
          text1: "Logout failed",
          text2: error.message,
        });
      } else {
        Toast.show({
          type: "success",
          text1: "Logged out",
          text2: "You have been successfully logged out",
        });
        router.replace("/");
      }
    } catch (error) {
      console.error("Logout error:", error);
      Toast.show({
        type: "error",
        text1: "Logout failed",
        text2: "An error occurred while logging out",
      });
    }
  };

  const handleSettings = (setting: string) => {
    // TODO: Handle different settings
    console.log("Settings:", setting);
  };

  const handleTabPress = (tab: "home" | "post" | "profile") => {
    if (tab === "home") {
      router.push("/posts");
    } else if (tab === "post") {
      router.push("/post");
    } else if (tab === "profile") {
      // Already on profile page
    }
  };

  if (loading) {
    return (
      <View style={[styles.wrapper, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#146C94" />
      </View>
    );
  }

  const displayName = authUser?.user_metadata?.name || authUser?.email?.split("@")[0] || "User";
  const username = profileData?.username ? `@${profileData.username}` : "@user";
  const email = profileData?.email || authUser?.email || "";
  const location = profileData?.location || "Not set";
  const status = profileData?.status ? "Online" : "Offline";
  const bio = profileData?.bio || "No bio available";
  const joinDate = profileData?.created_at
    ? new Date(profileData.created_at).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Unknown";

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={60} color="#146C94" />
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.username}>{username}</Text>

        <View style={styles.statusContainer}>
          <View style={styles.statusIndicator} />
          <Text style={styles.status}>{status}</Text>
        </View>

        <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
          <Ionicons name="create-outline" size={18} color="#146C94" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Bio Section */}
      <View style={styles.section}>
        <Text style={styles.bio}>{bio}</Text>
      </View>

      {/* Information Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Information</Text>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="mail-outline" size={20} color="#146C94" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{email}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="location-outline" size={20} color="#146C94" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>{location}</Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="calendar-outline" size={20} color="#146C94" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>{joinDate}</Text>
          </View>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>

        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => handleSettings("notifications")}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="notifications-outline" size={22} color="#146C94" />
            <Text style={styles.settingText}>Notifications</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => handleSettings("privacy")}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="lock-closed-outline" size={22} color="#146C94" />
            <Text style={styles.settingText}>Privacy</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => handleSettings("security")}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="shield-checkmark-outline" size={22} color="#146C94" />
            <Text style={styles.settingText}>Security</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => handleSettings("about")}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="information-circle-outline" size={22} color="#146C94" />
            <Text style={styles.settingText}>About</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      {/* Bottom spacing for navigation */}
      <View style={styles.bottomSpacing} />
      </ScrollView>
      <View style={styles.navigationContainer}>
        <Navigation activeTab="profile" onTabPress={handleTabPress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100, // Extra padding for fixed navigation
  },
  navigationContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5, // For Android shadow
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#146C94",
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#E6F4FE",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#146C94",
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#146C94",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#146C94",
    marginTop: 10,
  },
  username: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 6,
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
  },
  status: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "500",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: "#146C94",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#146C94",
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#146C94",
    marginBottom: 15,
  },
  bio: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E6F4FE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  settingText: {
    fontSize: 15,
    color: "#333",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#DC3545",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  bottomSpacing: {
    height: 30,
  },
});