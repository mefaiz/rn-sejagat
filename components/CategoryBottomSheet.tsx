import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants";
import { CategoryItem } from "../data/categories";

interface CategoryBottomSheetProps {
  visible: boolean;
  categories: CategoryItem[];
  onSelect: (category: CategoryItem) => void;
  onClose: () => void;
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
}

export const CategoryBottomSheet: React.FC<CategoryBottomSheetProps> = ({
  visible,
  categories,
  onSelect,
  onClose,
  isLoading,
  errorMessage,
  onRetry,
}) => {
  const renderItem = useCallback(
    ({ item }: { item: CategoryItem }) => (
      <TouchableOpacity
        style={styles.item}
        onPress={() => onSelect(item)}
        accessibilityRole="button"
        accessibilityLabel={item.title}
      >
        <View style={styles.icon}>
          <Ionicons
            name={item.icon as keyof typeof Ionicons.glyphMap}
            size={20}
            color={COLORS.primary}
          />
        </View>
        <Text style={styles.itemText}>{item.title}</Text>
      </TouchableOpacity>
    ),
    [onSelect],
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card}>
          <Text style={styles.title}>Categories Menu</Text>
          {isLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="small" color={COLORS.primary} />
              <Text style={styles.stateText}>Loading categories...</Text>
            </View>
          ) : errorMessage ? (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>{errorMessage}</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={onRetry}
                accessibilityRole="button"
                accessibilityLabel="Retry loading categories"
              >
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              data={categories}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <Text style={styles.stateText}>No categories available.</Text>
              }
            />
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  card: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: 28,
  },
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.muted,
    marginBottom: SPACING.lg,
  },
  list: {
    gap: SPACING.lg,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  stateText: {
    fontSize: TYPOGRAPHY.size.md,
    color: COLORS.muted,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  retryText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
  },
});
