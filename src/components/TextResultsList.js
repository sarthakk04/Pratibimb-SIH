// components/TextResultsList.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");

export default function TextResultsList({ lines, selectedIndex, onSelect }) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = (index) => {
    // Add a subtle scale animation on press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onSelect(index);
  };

  const renderItem = ({ item, index }) => (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[
          styles.lineCard,
          selectedIndex === index && styles.selectedLineCard,
        ]}
        onPress={() => handlePress(index)}
        activeOpacity={0.7}
      >
        {/* Selection Indicator */}
        <View
          style={[
            styles.selectionIndicator,
            selectedIndex === index && styles.selectionIndicatorSelected,
          ]}
        >
          {selectedIndex === index && (
            <Ionicons name="checkmark" size={16} color="#fff" />
          )}
        </View>

        {/* Line Number */}
        <View style={styles.lineNumber}>
          <Text style={styles.lineNumberText}>{index + 1}</Text>
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text
            style={[
              styles.lineText,
              selectedIndex === index && styles.selectedLineText,
            ]}
            numberOfLines={2}
          >
            {item}
          </Text>

          {/* Character Count */}
          <Text style={styles.charCount}>
            {item.length} character{item.length !== 1 ? "s" : ""}
          </Text>
        </View>

        {/* Selection Arrow */}
        <View style={styles.arrowContainer}>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={selectedIndex === index ? "#6366f1" : "#9ca3af"}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="text" size={20} color="#4b5563" />
        <Text style={styles.headerTitle}>Detected Text Lines</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{lines.length}</Text>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={lines}
        keyExtractor={(item, index) => `line-${index}-${item.substring(0, 10)}`}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      />

      {/* Footer Help Text */}
      {lines.length > 0 && (
        <View style={styles.footer}>
          <Ionicons name="information-circle" size={16} color="#6b7280" />
          <Text style={styles.helpText}>
            Tap on any text line to select it for script identification or
            transliteration
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    flex: 1,
  },
  badge: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  list: {
    maxHeight: 300,
  },
  listContent: {
    paddingBottom: 8,
  },
  lineCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  selectedLineCard: {
    backgroundColor: "#eef2ff",
    borderColor: "#6366f1",
    shadowColor: "#6366f1",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  selectionIndicatorSelected: {
    backgroundColor: "#6366f1",
    borderColor: "#6366f1",
  },
  lineNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  lineNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6366f1",
  },
  textContent: {
    flex: 1,
    marginRight: 12,
  },
  lineText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "500",
    lineHeight: 20,
    marginBottom: 4,
  },
  selectedLineText: {
    color: "#1e293b",
    fontWeight: "600",
  },
  charCount: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  arrowContainer: {
    opacity: 0.7,
  },
  footer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  helpText: {
    flex: 1,
    fontSize: 13,
    color: "#6b7280",
    lineHeight: 18,
    fontStyle: "italic",
  },
});

// Alternative compact style for shorter lists (optional):
/*
const compactStyles = StyleSheet.create({
  lineCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  lineText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
    lineHeight: 18,
  },
});
*/
