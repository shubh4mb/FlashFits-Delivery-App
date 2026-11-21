import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getItemImageUrl } from "./ImagePreviewModal";

interface OrderItemCardProps {
  item: any;
  index?: number;
  onPreviewPhoto?: (item: any) => void;
  showStatusBadge?: boolean;
}

export const OrderItemCard: React.FC<OrderItemCardProps> = ({
  item,
  index,
  onPreviewPhoto,
  showStatusBadge = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getItemImageUrl(item);
  const name = item.name || item.title || "Product Item";
  const size = item.size || item.variantSize || item.variant?.size || null;
  const quantity = item.quantity || 1;
  const price = typeof item.price === "number" ? item.price : Number(item.price) || null;
  const color = item.color?.name || (typeof item.color === "string" ? item.color : null);
  const tryStatus = item.tryStatus || "pending";
  const isOutOfStock = item.status === "out_of_stock" || tryStatus === "out_of_stock";

  const renderStatusBadge = () => {
    if (isOutOfStock) {
      return (
        <View style={[styles.statusBadge, { backgroundColor: "#fee2e2", borderColor: "#fca5a5" }]}>
          <Ionicons name="alert-circle" size={12} color="#b91c1c" />
          <Text style={[styles.statusBadgeText, { color: "#b91c1c", fontWeight: "700" }]}>Out of Stock</Text>
        </View>
      );
    }

    if (!showStatusBadge) return null;

    if (tryStatus === "accepted") {
      return (
        <View style={[styles.statusBadge, { backgroundColor: "#dcfce7", borderColor: "#86efac" }]}>
          <Ionicons name="checkmark-circle" size={12} color="#15803d" />
          <Text style={[styles.statusBadgeText, { color: "#15803d" }]}>Kept</Text>
        </View>
      );
    }
    if (tryStatus === "returned") {
      return (
        <View style={[styles.statusBadge, { backgroundColor: "#fee2e2", borderColor: "#fca5a5" }]}>
          <Ionicons name="return-down-back" size={12} color="#b91c1c" />
          <Text style={[styles.statusBadgeText, { color: "#b91c1c" }]}>Return</Text>
        </View>
      );
    }
    if (tryStatus === "not-triable") {
      return (
        <View style={[styles.statusBadge, { backgroundColor: "#f3e8ff", borderColor: "#d8b4fe" }]}>
          <Ionicons name="bag-check" size={12} color="#7e22ce" />
          <Text style={[styles.statusBadgeText, { color: "#7e22ce" }]}>Purchased</Text>
        </View>
      );
    }
    return (
      <View style={[styles.statusBadge, { backgroundColor: "#e0e7ff", borderColor: "#c7d2fe" }]}>
        <Ionicons name="shirt-outline" size={12} color="#4338ca" />
        <Text style={[styles.statusBadgeText, { color: "#4338ca" }]}>Try & Buy</Text>
      </View>
    );
  };

  const handlePress = () => {
    if (onPreviewPhoto) {
      onPreviewPhoto(item);
    }
  };

  return (
    <View style={[styles.cardContainer, isOutOfStock && { opacity: 0.7, backgroundColor: "#f8fafc", borderColor: "#fecaca" }]}>
      {/* Product Image Thumbnail with Tap to View */}
      <TouchableOpacity
        style={styles.imageWrapper}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        {imageUrl && !imageError ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.thumbnail}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.fallbackBox}>
            <Ionicons name="shirt-outline" size={26} color="#94a3b8" />
          </View>
        )}
        <View style={styles.zoomBadge}>
          <Ionicons name="scan-outline" size={11} color="#ffffff" />
        </View>
      </TouchableOpacity>

      {/* Details Column */}
      <View style={styles.detailsCol}>
        <View style={styles.titleRow}>
          <Text style={[styles.itemName, isOutOfStock && { textDecorationLine: "line-through", color: "#94a3b8" }]} numberOfLines={2}>
            {name}
          </Text>
          {renderStatusBadge()}
        </View>

        <View style={styles.badgesRow}>
          {size ? (
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeText}>Size: {size}</Text>
            </View>
          ) : null}

          <View style={[styles.metaBadge, { backgroundColor: "#fef3c7" }]}>
            <Text style={[styles.metaBadgeText, { color: "#92400e" }]}>Qty: {quantity}</Text>
          </View>

          {color ? (
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeText}>{color}</Text>
            </View>
          ) : null}

          {price != null ? (
            <Text style={[styles.itemPrice, isOutOfStock && { textDecorationLine: "line-through", color: "#94a3b8" }]}>₹{price}</Text>
          ) : null}
        </View>

        {isOutOfStock ? (
          <View style={{ marginTop: 4, flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Ionicons name="information-circle-outline" size={12} color="#dc2626" />
            <Text style={{ fontSize: 11, color: "#dc2626", fontWeight: "600" }}>
              Excluded by store: {item.outOfStockReason || "Unavailable"}
            </Text>
          </View>
        ) : null}
      </View>

      {/* Quick View Button */}
      {onPreviewPhoto ? (
        <TouchableOpacity
          style={styles.viewBtn}
          onPress={handlePress}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="eye-outline" size={18} color="#4f46e5" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1.5,
  },
  imageWrapper: {
    width: 66,
    height: 66,
    borderRadius: 12,
    backgroundColor: "#f8fafc",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  fallbackBox: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
  },
  zoomBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    borderRadius: 4,
    paddingHorizontal: 3,
    paddingVertical: 2,
  },
  detailsCol: {
    flex: 1,
    marginLeft: 12,
    marginRight: 6,
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 6,
    marginBottom: 6,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1e293b",
    lineHeight: 18,
    flex: 1,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  badgesRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  metaBadge: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  metaBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#475569",
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0f172a",
    marginLeft: "auto",
  },
  viewBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#eef2ff",
    justifyContent: "center",
    alignItems: "center",
  },
});
