import React, { useMemo } from "react";
import { FlatList, ListRenderItem, StyleSheet, TouchableOpacity, View } from "react-native";

export interface GridItem {
  id: string;
  title: string;
  icon?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

interface GridViewProps {
  data: GridItem[];
  columns?: number;
  spacing?: number;
  onItemPress?: (item: GridItem) => void;
  renderItem?: (item: GridItem) => React.ReactNode;
  testID?: string;
}

export const GridView: React.FC<GridViewProps> = ({
  data,
  columns = 2,
  spacing = 12,
  onItemPress,
  renderItem,
  testID,
}) => {
  const groupedData = useMemo(() => {
    const groups: GridItem[][] = [];
    for (let i = 0; i < data.length; i += columns) {
      groups.push(data.slice(i, i + columns));
    }
    return groups;
  }, [data, columns]);

  const renderRow: ListRenderItem<GridItem[]> = ({ item: rowItems }) => {
    return (
      <View style={[styles.row, { marginBottom: spacing }]}>
        {rowItems.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.itemContainer,
              {
                marginRight: index < rowItems.length - 1 ? spacing : 0,
                width: `${100 / columns}%`,
              },
            ]}
          >
            {renderItem ? (
              <View style={styles.itemWrapper}>{renderItem(item)}</View>
            ) : (
              <GridItemComponent
                item={item}
                onPress={() => {
                  item.onPress?.();
                  onItemPress?.(item);
                }}
              />
            )}
          </View>
        ))}
        {/* Fill empty slots in the last row */}
        {rowItems.length < columns &&
          Array.from({ length: columns - rowItems.length }).map((_, index) => (
            <View
              key={`empty-${index}`}
              style={[
                styles.itemContainer,
                {
                  width: `${100 / columns}%`,
                },
              ]}
            />
          ))}
      </View>
    );
  };

  return (
    <View style={styles.container} testID={testID} accessibilityRole="grid">
      <FlatList
        data={groupedData}
        renderItem={renderRow}
        keyExtractor={(_, index) => `row-${index}`}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
};

interface GridItemComponentProps {
  item: GridItem;
  onPress?: () => void;
}

const GridItemComponent: React.FC<GridItemComponentProps> = ({
  item,
  onPress,
}) => {
  const Component = onPress ? TouchableOpacity : View;
  
  return (
    <Component
      style={styles.gridItem}
      onPress={onPress}
      accessibilityRole={onPress ? "button" : "none"}
      accessibilityLabel={item.accessibilityLabel || item.title}
      accessibilityHint={item.accessibilityHint}
      accessible={true}
      activeOpacity={onPress ? 0.7 : undefined}
    >
      {item.icon && (
        <View style={styles.iconContainer}>
          {/* Icon would be rendered here - using placeholder for now */}
        </View>
      )}
      {/* Title would be rendered here */}
    </Component>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  contentContainer: {
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: "row",
    width: "100%",
  },
  itemContainer: {
    aspectRatio: 1,
  },
  itemWrapper: {
    flex: 1,
  },
  gridItem: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 120,
  },
  iconContainer: {
    marginBottom: 8,
  },
});

