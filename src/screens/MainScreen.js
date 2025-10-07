import React, { useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { performOCR } from "../api/ocrService";
import { identifyScript, transliterateToHindi } from "../api/groq";
import TextResultsList from "../components/TextResultsList";
import { HistoryContext } from "../contexts/HistoryContext";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");

export default function MainScreen() {
  const [imageUri, setImageUri] = useState(null);
  const [lines, setLines] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [identifyingScript, setIdentifyingScript] = useState(false);
  const [identifiedScript, setIdentifiedScript] = useState("");
  const [transliterated, setTransliterated] = useState("");
  const { addEntry } = useContext(HistoryContext);

  const pickImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Please allow access to your photo library to select images."
        );
        return;
      }

      const res = await ImagePicker.launchImageLibraryAsync({
        quality: 0.9,
        allowsEditing: true,
        aspect: [4, 3],
      });

      if (res.canceled) return;

      const asset = res.assets[0];
      setImageUri(asset.uri);
      setLoading(true);

      const rlines = await performOCR(asset.uri);
      setLines(rlines);
      setSelectedIndex(null);
      setIdentifiedScript("");
      setTransliterated("");

      if (rlines.length === 0) {
        Alert.alert(
          "No Text Detected",
          "We couldn't find any readable text in this image. Try a clearer image with better lighting and contrast."
        );
      }
    } catch (e) {
      console.error(e);
      Alert.alert(
        "Processing Error",
        e.message || "Failed to process the image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Camera Permission Required",
          "Please allow camera access to capture images."
        );
        return;
      }

      const res = await ImagePicker.launchCameraAsync({
        quality: 0.9,
        allowsEditing: true,
        aspect: [4, 3],
      });

      if (res.canceled) return;

      const asset = res.assets[0];
      setImageUri(asset.uri);
      setLoading(true);

      const rlines = await performOCR(asset.uri);
      setLines(rlines);
      setSelectedIndex(null);
      setIdentifiedScript("");
      setTransliterated("");

      if (rlines.length === 0) {
        Alert.alert(
          "No Text Found",
          "Ensure the text is clear, well-lit, and properly focused in the frame."
        );
      }
    } catch (e) {
      console.error(e);
      Alert.alert(
        "Capture Error",
        e.message || "Failed to capture and process image"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleIdentifyScript = async () => {
    if (selectedIndex == null) {
      Alert.alert(
        "Select Text",
        "Please tap on a detected text line to select it first."
      );
      return;
    }
    const text = lines[selectedIndex];
    setIdentifyingScript(true);
    setIdentifiedScript("");
    try {
      const script = await identifyScript(text);
      setIdentifiedScript(script);
    } catch (err) {
      console.error(err);
      Alert.alert(
        "Identification Failed",
        "Could not identify the script. Please try again."
      );
    } finally {
      setIdentifyingScript(false);
    }
  };

  const handleTransliterate = async () => {
    if (selectedIndex == null) {
      Alert.alert(
        "Select Text",
        "Please tap on a detected text line to select it first."
      );
      return;
    }
    const text = lines[selectedIndex];
    setLoading(true);
    setTransliterated("");
    try {
      const out = await transliterateToHindi(text);
      setTransliterated(out);
      await addEntry(text, out);
    } catch (err) {
      console.error(err);
      Alert.alert(
        "Transliteration Failed",
        "Could not transliterate the text. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Ionicons name="scan" size={32} color="#fff" />
        <Text style={styles.title}>Pratibimb</Text>
        <Text style={styles.subtitle}>Smart Vision for Every Language.</Text>
      </LinearGradient>

      {/* Action Buttons Section */}
      <View style={styles.actionSection}>
        <Text style={styles.sectionTitle}>Get Started</Text>
        <Text style={styles.sectionDescription}>
          Capture or upload an image containing text to begin
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={takePhoto}>
            <LinearGradient
              colors={["#4facfe", "#00f2fe"]}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="camera" size={24} color="#fff" />
              <Text style={styles.primaryButtonText}>Scan Text</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={pickImage}>
            <View style={styles.secondaryButtonContent}>
              <Ionicons name="image" size={24} color="#4facfe" />
              <Text style={styles.secondaryButtonText}>Upload Image</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Image Preview Section */}
      {imageUri && (
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Image Preview</Text>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        </View>
      )}

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4facfe" />
          <Text style={styles.loadingText}>Processing image...</Text>
        </View>
      )}

      {/* Results Section */}
      {lines.length > 0 && (
        <View style={styles.resultsSection}>
          <Text style={styles.sectionTitle}>Detected Text</Text>
          <Text style={styles.sectionDescription}>
            Tap on any text line below to select it for analysis
          </Text>

          <View style={styles.resultsContainer}>
            <TextResultsList
              lines={lines}
              selectedIndex={selectedIndex}
              onSelect={setSelectedIndex}
            />

            {/* Action Buttons */}
            <View style={styles.analysisButtons}>
              <TouchableOpacity
                style={[
                  styles.analysisButton,
                  styles.identifyButton,
                  selectedIndex === null && styles.disabledButton,
                ]}
                onPress={handleIdentifyScript}
                disabled={identifyingScript || selectedIndex === null}
              >
                {identifyingScript ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Ionicons name="search" size={20} color="#fff" />
                )}
                <Text style={styles.analysisButtonText}>
                  {identifyingScript ? "Identifying..." : "Identify Script"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.analysisButton,
                  styles.transliterateButton,
                  selectedIndex === null && styles.disabledButton,
                ]}
                onPress={handleTransliterate}
                disabled={loading || selectedIndex === null}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Ionicons name="language" size={20} color="#fff" />
                )}
                <Text style={styles.analysisButtonText}>
                  {loading ? "Processing..." : "Transliterate"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Script Identification Result */}
            {identifiedScript ? (
              <View style={[styles.resultCard, styles.scriptCard]}>
                <View style={styles.resultHeader}>
                  <Ionicons name="document-text" size={20} color="#6366f1" />
                  <Text style={styles.resultTitle}>Script Identified</Text>
                </View>
                <Text style={styles.scriptText}>{identifiedScript}</Text>
              </View>
            ) : null}

            {/* Transliteration Result */}
            {transliterated ? (
              <View style={[styles.resultCard, styles.transliterationCard]}>
                <View style={styles.resultHeader}>
                  <Ionicons name="text" size={20} color="#059669" />
                  <Text style={styles.resultTitle}>Hindi Transliteration</Text>
                </View>
                <Text style={styles.transliterationText}>{transliterated}</Text>
              </View>
            ) : null}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: "center",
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
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginTop: 12,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginTop: 6,
    fontWeight: "500",
  },
  actionSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 24,
    lineHeight: 22,
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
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
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 12,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 18,
    borderWidth: 2,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  secondaryButtonText: {
    color: "#4facfe",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  imageSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  imageContainer: {
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    backgroundColor: "#fff",
    padding: 4,
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 16,
  },
  loadingContainer: {
    padding: 32,
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "500",
  },
  resultsSection: {
    paddingHorizontal: 24,
  },
  resultsContainer: {
    marginTop: 16,
  },
  analysisButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    marginBottom: 16,
  },
  analysisButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 14,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  identifyButton: {
    backgroundColor: "#6366f1",
  },
  transliterateButton: {
    backgroundColor: "#10b981",
  },
  disabledButton: {
    opacity: 0.6,
  },
  analysisButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resultCard: {
    padding: 20,
    borderRadius: 16,
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scriptCard: {
    backgroundColor: "#eef2ff",
    borderLeftWidth: 4,
    borderLeftColor: "#6366f1",
  },
  transliterationCard: {
    backgroundColor: "#ecfdf5",
    borderLeftWidth: 4,
    borderLeftColor: "#10b981",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
  },
  scriptText: {
    fontSize: 18,
    color: "#3730a3",
    fontWeight: "600",
    lineHeight: 24,
  },
  transliterationText: {
    fontSize: 20,
    color: "#065f46",
    fontWeight: "600",
    lineHeight: 28,
    textAlign: "left",
  },
});
