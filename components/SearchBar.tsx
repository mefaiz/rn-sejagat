import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClose: () => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  onClose,
  placeholder = "Search...",
}) => {
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        autoFocus={true}
        accessibilityLabel="Search input"
        accessibilityRole="searchbox"
        accessibilityHint="Enter text to search"
      />
      <TouchableOpacity
        onPress={handleClose}
        style={styles.closeButton}
        accessibilityRole="button"
        accessibilityLabel="Close search"
        accessibilityHint="Closes the search bar"
      >
        <Ionicons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: "#111",
    marginRight: 8,
  },
  closeButton: {
    padding: 4,
  },
});

