import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");
const NAME_KEY = "LENS_CLONE_PROFILE_NAME";
const PREF_KEY = "LENS_CLONE_PROFILE_PREF";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [pref, setPref] = useState("Devanagari");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const n = await AsyncStorage.getItem(NAME_KEY);
      const p = await AsyncStorage.getItem(PREF_KEY);
      if (n) setName(n);
      if (p) setPref(p);
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  };

  const save = async () => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      await AsyncStorage.setItem(NAME_KEY, name || "");
      await AsyncStorage.setItem(PREF_KEY, pref || "Devanagari");

      Alert.alert(
        "✅ Profile Saved",
        "Your profile settings have been updated successfully.",
        [{ text: "OK" }]
      );
    } catch (error) {
      console.error("Error saving profile:", error);
      Alert.alert(
        "❌ Save Failed",
        "There was an error saving your profile. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const clearProfile = () => {
    Alert.alert(
      "Clear Profile",
      "Are you sure you want to clear your profile information?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            setName("");
            setPref("Devanagari");
            await AsyncStorage.multiRemove([NAME_KEY, PREF_KEY]);
            Alert.alert("Profile Cleared", "Your profile has been reset.");
          },
        },
      ]
    );
  };

  const scriptOptions = [
    "Devanagari",
    "Bengali",
    "Gurmukhi",
    "Gujarati",
    "Oriya",
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <LinearGradient
          colors={["#667eea", "#764ba2"]}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.profileIcon}>
              <Ionicons name="person" size={32} color="#667eea" />
            </View>
            <Text style={styles.title}>Profile Settings</Text>
            <Text style={styles.subtitle}>
              {name ? `Welcome back, ${name}!` : "Customize your experience"}
            </Text>
          </View>
        </LinearGradient>

        {/* Profile Form */}
        <View style={styles.formContainer}>
          {/* Name Input */}
          <View style={styles.inputSection}>
            <View style={styles.inputHeader}>
              <Ionicons name="person-outline" size={20} color="#4b5563" />
              <Text style={styles.inputLabel}>Your Name</Text>
            </View>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#9ca3af"
            />
            <Text style={styles.inputHelp}>
              This name will be used to personalize your experience
            </Text>
          </View>

          {/* Script Preference */}
          <View style={styles.inputSection}>
            <View style={styles.inputHeader}>
              <Ionicons name="language-outline" size={20} color="#4b5563" />
              <Text style={styles.inputLabel}>Preferred Script</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.scriptScrollView}
              contentContainerStyle={styles.scriptContainer}
            >
              {scriptOptions.map((script) => (
                <TouchableOpacity
                  key={script}
                  style={[
                    styles.scriptOption,
                    pref === script && styles.scriptOptionSelected,
                  ]}
                  onPress={() => setPref(script)}
                >
                  <Text
                    style={[
                      styles.scriptOptionText,
                      pref === script && styles.scriptOptionTextSelected,
                    ]}
                  >
                    {script}
                  </Text>
                  {pref === script && (
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.inputHelp}>
              Select your preferred script for transliteration
            </Text>
          </View>

          {/* Stats Section */}
          <View style={styles.statsCard}>
            <LinearGradient
              colors={["#f8fafc", "#e2e8f0"]}
              style={styles.statsGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.statItem}>
                <Ionicons name="settings" size={24} color="#6366f1" />
                <Text style={styles.statValue}>Profile</Text>
                <Text style={styles.statLabel}>Settings</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Ionicons name="language" size={24} color="#10b981" />
                <Text style={styles.statValue}>{pref}</Text>
                <Text style={styles.statLabel}>Script</Text>
              </View>
            </LinearGradient>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
              onPress={save}
              disabled={isSaving}
            >
              <LinearGradient
                colors={["#4facfe", "#00f2fe"]}
                style={styles.saveButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                {isSaving ? (
                  <Ionicons name="refresh" size={20} color="#fff" />
                ) : (
                  <Ionicons name="save-outline" size={20} color="#fff" />
                )}
                <Text style={styles.saveButtonText}>
                  {isSaving ? "Saving..." : "Save Profile"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearButton} onPress={clearProfile}>
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
              <Text style={styles.clearButtonText}>Clear Profile</Text>
            </TouchableOpacity>
          </View>

          {/* Tips Section */}
          <View style={styles.tipsCard}>
            <View style={styles.tipsHeader}>
              <Ionicons name="bulb-outline" size={24} color="#f59e0b" />
              <Text style={styles.tipsTitle}>Profile Tips</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              <Text style={styles.tipText}>
                Set your name for a personalized experience
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              <Text style={styles.tipText}>
                Choose your preferred script for transliteration
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              <Text style={styles.tipText}>
                Your settings are saved locally on your device
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerContent: {
    alignItems: "center",
  },
  profileIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginTop: 8,
    fontWeight: "500",
    textAlign: "center",
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  inputSection: {
    marginBottom: 32,
  },
  inputHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#e2e8f0",
    padding: 18,
    borderRadius: 16,
    fontSize: 16,
    fontWeight: "500",
    color: "#1e293b",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputHelp: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 8,
    marginLeft: 32,
    fontStyle: "italic",
  },
  scriptScrollView: {
    marginBottom: 8,
  },
  scriptContainer: {
    gap: 12,
    paddingRight: 24,
  },
  scriptOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: "#f1f5f9",
    borderWidth: 2,
    borderColor: "#e2e8f0",
  },
  scriptOptionSelected: {
    backgroundColor: "#6366f1",
    borderColor: "#6366f1",
  },
  scriptOptionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
  },
  scriptOptionTextSelected: {
    color: "#fff",
  },
  statsCard: {
    marginBottom: 32,
  },
  statsGradient: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#e2e8f0",
    marginHorizontal: 16,
  },
  actionButtons: {
    gap: 16,
    marginBottom: 32,
  },
  saveButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#4facfe",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 12,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#fff",
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#fecaca",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clearButtonText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "600",
  },
  tipsCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tipsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
});
