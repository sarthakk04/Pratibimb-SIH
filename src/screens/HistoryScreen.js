import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from "react-native";
import { HistoryContext } from "../contexts/HistoryContext";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");

export default function HistoryScreen() {
  const { history, clearHistory } = useContext(HistoryContext);

  const handleClearHistory = () => {
    if (history.length === 0) return;

    Alert.alert(
      "Clear History",
      "Are you sure you want to clear all transliteration history? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear All",
          style: "destructive",
          onPress: clearHistory,
        },
      ]
    );
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `Today, ${date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    } else if (diffDays === 1) {
      return `Yesterday, ${date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Ionicons name="time" size={28} color="#fff" />
        <Text style={styles.title}>Transliteration History</Text>
        <Text style={styles.subtitle}>Your recent Transliterations</Text>

        {history.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearHistory}
          >
            <Ionicons name="trash-outline" size={20} color="#fff" />
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </LinearGradient>

      {/* History List */}
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.historyCard,
              index === 0 && styles.firstCard,
              index === history.length - 1 && styles.lastCard,
            ]}
          >
            {/* Card Header with Timestamp */}
            <View style={styles.cardHeader}>
              <View style={styles.timestampContainer}>
                <Ionicons name="time-outline" size={14} color="#6b7280" />
                <Text style={styles.timestamp}>
                  {formatTimestamp(item.createdAt)}
                </Text>
              </View>
              <View style={styles.itemNumber}>
                <Text style={styles.itemNumberText}>
                  #{history.length - index}
                </Text>
              </View>
            </View>

            {/* Original Text */}
            <View style={styles.textSection}>
              <View style={styles.languageLabel}>
                <Ionicons name="text" size={16} color="#4b5563" />
                <Text style={styles.languageLabelText}>Original Text</Text>
              </View>
              <Text style={styles.originalText} numberOfLines={3}>
                {item.original}
              </Text>
            </View>

            {/* Transliterated Text */}
            <View style={styles.textSection}>
              <View style={styles.languageLabel}>
                <Ionicons name="language" size={16} color="#059669" />
                <Text style={[styles.languageLabelText, styles.hindiLabel]}>
                  Hindi Transliteration
                </Text>
              </View>
              <Text style={styles.transliteratedText} numberOfLines={3}>
                {item.transliterated}
              </Text>
            </View>

            {/* Divider */}
            {index < history.length - 1 && <View style={styles.cardDivider} />}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={64} color="#cbd5e1" />
            <Text style={styles.emptyTitle}>No Transliteration History</Text>
            <Text style={styles.emptyDescription}>
              Your transliterations will appear here. Start by scanning or
              uploading an image with text.
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer Stats */}
      {history.length > 0 && (
        <View style={styles.footer}>
          <LinearGradient
            colors={["#f8fafc", "#e2e8f0"]}
            style={styles.statsCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.statItem}>
              <Ionicons name="list" size={20} color="#6366f1" />
              <Text style={styles.statNumber}>{history.length}</Text>
              <Text style={styles.statLabel}>Total transliterations</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="calendar" size={20} color="#10b981" />
              <Text style={styles.statNumber}>
                {
                  new Set(
                    history.map((item) =>
                      new Date(item.createdAt).toDateString()
                    )
                  ).size
                }
              </Text>
              <Text style={styles.statLabel}>Active Days</Text>
            </View>
          </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 16,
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
    fontSize: 28,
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
    textAlign: "center",
  },
  clearButton: {
    position: "absolute",
    top: 60,
    right: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: "#6366f1",
  },
  firstCard: {
    marginTop: 8,
  },
  lastCard: {
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  timestampContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  timestamp: {
    fontSize: 13,
    color: "#6b7280",
    fontWeight: "500",
  },
  itemNumber: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  itemNumberText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  textSection: {
    marginBottom: 16,
  },
  languageLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  languageLabelText: {
    fontSize: 14,
    color: "#4b5563",
    fontWeight: "600",
  },
  hindiLabel: {
    color: "#059669",
  },
  originalText: {
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "500",
    lineHeight: 22,
    backgroundColor: "#f8fafc",
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#d1d5db",
  },
  transliteratedText: {
    fontSize: 18,
    color: "#065f46",
    fontWeight: "600",
    lineHeight: 24,
    backgroundColor: "#f0fdf4",
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#10b981",
    textAlign: "left",
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#475569",
    marginTop: 20,
    marginBottom: 12,
    textAlign: "center",
  },
  emptyDescription: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1e293b",
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#e2e8f0",
    marginHorizontal: 10,
  },
});
