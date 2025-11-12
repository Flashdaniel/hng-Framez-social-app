import { useAuth } from "@/components/contexts/Authentication";
import Navigation from "@/components/Navigation";
import { supabase } from "@/supabase";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

export default function CreatePost() {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTabPress = (tab: "home" | "post" | "profile") => {
    if (tab === "home") {
      router.push("/posts");
    } else if (tab === "post") {
      // Already on post page
    } else if (tab === "profile") {
      router.push("/userprofile");
    }
  };

  const handleCreatePost = async () => {
    if (!content.trim() && !imageUrl.trim()) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Please add some content or an image",
      });
      return;
    }

    if (!user?.email) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "User not authenticated",
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("posts").insert({
        content: content.trim(),
        image_url: imageUrl.trim() || null,
        user_email: user.email,
      });

      if (error) {
        console.error("Error creating post:", error);
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "Failed to create post",
        });
      } else {
        Toast.show({
          type: "success",
          text1: "Success",
          text2: "Post created successfully!",
        });
        // Clear form
        setContent("");
        setImageUrl("");
        // Navigate to posts feed
        router.push("/posts");
      }
    } catch (error) {
      console.error("Error:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Failed to create post",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#146C94" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity
          onPress={handleCreatePost}
          disabled={loading}
          style={styles.postButton}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.postButtonText}>Post</Text>
          )}
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inputSection}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={24} color="#146C94" />
          </View>
          <TextInput
            style={styles.textInput}
            placeholder="What's on your mind?"
            placeholderTextColor="#999"
            multiline
            numberOfLines={8}
            value={content}
            onChangeText={setContent}
            textAlignVertical="top"
          />
        </View>

        {imageUrl ? (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: imageUrl }} style={styles.imagePreview} />
            <TouchableOpacity
              style={styles.removeImageButton}
              onPress={() => setImageUrl("")}
            >
              <Ionicons name="close-circle" size={24} color="#DC3545" />
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              // Simple prompt for image URL (in production, use expo-image-picker)
              Toast.show({
                type: "info",
                text1: "Image URL",
                text2: "Enter image URL in the field below",
              });
            }}
          >
            <Ionicons name="image-outline" size={24} color="#146C94" />
            <Text style={styles.actionButtonText}>Add Image</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.imageUrlInputContainer}>
          <Text style={styles.imageUrlLabel}>Image URL (optional)</Text>
          <TextInput
            style={styles.imageUrlInput}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor="#999"
            value={imageUrl}
            onChangeText={setImageUrl}
            autoCapitalize="none"
            keyboardType="url"
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      <View style={styles.navigationContainer}>
        <Navigation activeTab="post" onTabPress={handleTabPress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#146C94",
  },
  postButton: {
    backgroundColor: "#146C94",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 70,
    alignItems: "center",
  },
  postButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  inputSection: {
    flexDirection: "row",
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E6F4FE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    minHeight: 120,
    padding: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
  },
  imagePreviewContainer: {
    position: "relative",
    marginBottom: 20,
  },
  imagePreview: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    resizeMode: "cover",
  },
  removeImageButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
  },
  actionsContainer: {
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 16,
    color: "#146C94",
    fontWeight: "500",
  },
  imageUrlInputContainer: {
    marginBottom: 20,
  },
  imageUrlLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  imageUrlInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: "#333",
  },
  bottomSpacing: {
    height: 20,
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
    elevation: 5,
  },
});

