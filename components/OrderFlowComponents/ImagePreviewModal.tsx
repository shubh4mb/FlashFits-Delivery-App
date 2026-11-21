import React from "react";
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export const getItemImageUrl = (item: any): string | null => {
  if (!item) return null;
  if (typeof item.image === "string" && item.image.trim().length > 0) {
    return item.image.trim();
  }
  if (item.image?.url && typeof item.image.url === "string" && item.image.url.trim().length > 0) {
    return item.image.url.trim();
  }
  if (Array.isArray(item.images) && item.images.length > 0) {
    const first = item.images[0];
    if (typeof first === "string" && first.trim().length > 0) return first.trim();
    if (first?.url && typeof first.url === "string" && first.url.trim().length > 0) return first.url.trim();
  }
  if (typeof item.imageUrl === "string" && item.imageUrl.trim().length > 0) {
    return item.imageUrl.trim();
  }
  if (typeof item.thumbnail === "string" && item.thumbnail.trim().length > 0) {
    return item.thumbnail.trim();
  }
  return null;
};

interface ImagePreviewModalProps {
  visible: boolean;
  onClose: () => void;
  item: any;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  visible,
  onClose,
  item,
}) => {
  if (!visible || !item) return null;

  const imageUrl = getItemImageUrl(item);
  const name = item.name || item.title || "Product";
  const size = item.size || item.variantSize || item.variant?.size || null;
  const quantity = item.quantity || 1;
  const price = typeof item.price === "number" ? item.price : Number(item.price) || null;
  const color = item.color?.name || (typeof item.color === "string" ? item.color : null);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              {/* Header with Close Button */}
              <View style={styles.header}>
                <Text style={styles.headerTitle} numberOfLines={1}>
                  Product Inspection
                </Text>
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={onClose}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Ionicons name="close" size={24} color="#1e293b" />
                </TouchableOpacity>
              </View>

              {/* Image Box */}
              <View style={styles.imageContainer}>
                {imageUrl ? (
                  <Image
                    source={{ uri: imageUrl }}
                    style={styles.fullImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.noImagePlaceholder}>
                    <Ionicons name="shirt-outline" size={64} color="#94a3b8" />
                    <Text style={styles.noImageText}>No photo available</Text>
                  </View>
                )}
              </View>

              {/* Product Details Section */}
              <View style={styles.detailsContainer}>
                <Text style={styles.productName} numberOfLines={2}>
                  {name}
                </Text>

                <View style={styles.metaRow}>
                  {size ? (
                    <View style={styles.badge}>
                      <Ionicons name="pricetag-outline" size={13} color="#475569" />
                      <Text style={styles.badgeText}>Size: {size}</Text>
                    </View>
                  ) : null}

                  <View style={[styles.badge, { backgroundColor: "#fef3c7" }]}>
                    <Ionicons name="layers-outline" size={13} color="#92400e" />
                    <Text style={[styles.badgeText, { color: "#92400e" }]}>Qty: {quantity}</Text>
                  </View>

                  {color ? (
                    <View style={[styles.badge, { backgroundColor: "#f1f5f9" }]}>
                      <Ionicons name="color-palette-outline" size={13} color="#475569" />
                      <Text style={styles.badgeText}>{color}</Text>
                    </View>
                  ) : null}

                  {price != null ? (
                    <View style={[styles.badge, { backgroundColor: "#ecfdf5", marginLeft: "auto" }]}>
                      <Text style={[styles.badgeText, { color: "#065f46", fontWeight: "800", fontSize: 13 }]}>
                        ₹{price}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>

              {/* Bottom Action */}
              <TouchableOpacity style={styles.dismissBtn} onPress={onClose} activeOpacity={0.85}>
                <Text style={styles.dismissBtnText}>Close Preview</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  modalContent: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    flex: 1,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    height: 280,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  noImagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  noImageText: {
    fontSize: 13,
    color: "#94a3b8",
    fontWeight: "500",
  },
  detailsContainer: {
    padding: 16,
    backgroundColor: "#ffffff",
  },
  productName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
    lineHeight: 22,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#f1f5f9",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  dismissBtn: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#4f46e5",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dismissBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
});
