import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GetRiderOrderChatApi, SendRiderOrderChatApi } from "../../api/orderFlow";

const RIDER_QUICK_REPLIES = [
  "I've arrived at your gate",
  "Please share a landmark",
  "Waiting outside, please come out",
  "Reaching in 5 mins",
  "Please answer my call",
];

interface Props {
  visible: boolean;
  orderId?: string;
  onClose: () => void;
}

export const OrderChatModal: React.FC<Props> = ({ visible, orderId, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [instructions, setInstructions] = useState("");
  const [input, setInput] = useState("");
  const listRef = useRef<FlatList>(null);

  const fetchMessages = async () => {
    if (!orderId) return;
    try {
      const res = await GetRiderOrderChatApi(orderId);
      setMessages(Array.isArray(res?.messages) ? res.messages : []);
      setInstructions(res?.riderInstructions || "");
    } catch {
      // Silent poll error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!visible || !orderId) return;
    setLoading(true);
    fetchMessages();
    const timer = setInterval(fetchMessages, 5000);
    return () => clearInterval(timer);
  }, [visible, orderId]);

  const handleSend = async (textToSend: string, isQuickReply = false) => {
    const clean = textToSend.trim();
    if (!clean || !orderId || sending) return;
    try {
      setSending(true);
      if (!isQuickReply) setInput("");
      const res = await SendRiderOrderChatApi(orderId, clean, isQuickReply);
      if (res?.message) {
        setMessages((prev) => [...prev, res.message]);
        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
      }
    } catch {
      // Ignore send error
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Customer Chat</Text>
            <Text style={styles.subtitle}>Phone numbers remain private</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>

        {!!instructions && (
          <View style={styles.instructionBanner}>
            <Text style={styles.instructionLabel}>Customer Delivery Note:</Text>
            <Text style={styles.instructionText}>{instructions}</Text>
          </View>
        )}

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {loading ? (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#0f172a" />
            </View>
          ) : (
            <FlatList
              ref={listRef}
              data={messages}
              keyExtractor={(item, idx) => String(item._id || idx)}
              contentContainerStyle={styles.listContent}
              ListEmptyComponent={
                <Text style={styles.emptyText}>
                  No messages yet. Use a quick reply below to message the customer.
                </Text>
              }
              renderItem={({ item }) => {
                const isRider = item.senderRole === "rider";
                return (
                  <View style={[styles.bubble, isRider ? styles.bubbleRight : styles.bubbleLeft]}>
                    <Text style={[styles.bubbleText, isRider && { color: "#fff" }]}>
                      {item.text}
                    </Text>
                  </View>
                );
              }}
            />
          )}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickWrap}
          >
            {RIDER_QUICK_REPLIES.map((chip) => (
              <TouchableOpacity
                key={chip}
                style={styles.quickChip}
                onPress={() => handleSend(chip, true)}
              >
                <Text style={styles.quickChipText}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Message customer..."
              value={input}
              onChangeText={setInput}
              returnKeyType="send"
              onSubmitEditing={() => handleSend(input, false)}
            />
            <TouchableOpacity
              style={[styles.sendBtn, (!input.trim() || sending) && { opacity: 0.5 }]}
              onPress={() => handleSend(input, false)}
              disabled={!input.trim() || sending}
            >
              <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  title: { fontSize: 17, fontWeight: "800", color: "#0F172A" },
  subtitle: { fontSize: 12, color: "#64748B", marginTop: 2 },
  closeBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: "#F1F5F9", borderRadius: 8 },
  closeText: { fontSize: 13, fontWeight: "700", color: "#0F172A" },
  instructionBanner: {
    backgroundColor: "#FEF3C7",
    borderBottomWidth: 1,
    borderBottomColor: "#FDE68A",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  instructionLabel: { fontSize: 11, fontWeight: "800", color: "#92400E", textTransform: "uppercase" },
  instructionText: { fontSize: 13, fontWeight: "600", color: "#78350F", marginTop: 2 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  listContent: { padding: 16, gap: 10 },
  emptyText: { textAlign: "center", color: "#64748B", marginTop: 32, fontSize: 13 },
  bubble: { maxWidth: "80%", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14 },
  bubbleRight: { alignSelf: "flex-end", backgroundColor: "#0F172A", borderBottomRightRadius: 4 },
  bubbleLeft: { alignSelf: "flex-start", backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E8F0", borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 14, color: "#0F172A" },
  quickWrap: { paddingHorizontal: 12, paddingVertical: 8, gap: 8, alignItems: "center" },
  quickChip: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  quickChipText: { fontSize: 12, fontWeight: "600", color: "#334155" },
  inputRow: {
    flexDirection: "row",
    padding: 12,
    gap: 8,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  input: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0F172A",
  },
  sendBtn: {
    backgroundColor: "#0F172A",
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  sendText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
