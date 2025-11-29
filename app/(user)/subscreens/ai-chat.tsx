import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { JSX, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// 👇 ITO NA YUNG IMPORT NG TOTOONG SERVICE MO (PRESERVED)
import { NutritionAiService } from "../../../services/NutritionAiService";

// --- THEME (Matched with Dashboard) ---
const THEME_COLOR = "#4B0082"; // Indigo
const BG_COLOR = "#F8F9FE";    // Clean Background
const TEXT_DARK = "#1A1A1A";
const TEXT_GRAY = "#8E8E93";
const AI_BUBBLE_BG = "#FFFFFF"; // Mas malinis na puti para sa AI
const USER_BUBBLE_BG = THEME_COLOR;

// --- Interface ---
interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  showQuickReplies?: boolean;
}

export default function AiChatScreen(): JSX.Element {
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);

  // --- States ---
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);

  // --- Initial Welcome Message (Your content, preserved) ---
  useEffect(() => {
    setMessages([
      {
        id: "welcome-msg",
        text: `Hi! I'm your AI nutrition assistant connected to n8n.\n\nI'm ready to help you with your diet goals!`,
        sender: "ai",
        showQuickReplies: true,
      },
    ]);
  }, []);

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  // --- 🌟 REAL SEND FUNCTION (HINDI GINALAW ANG LOGIC) 🌟 ---
  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || isAiTyping) return;

    // 1. UI: Add User Message immediately
    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => {
      // Remove quick replies from previous messages
      const cleaned = prev.map(m => ({...m, showQuickReplies: false}));
      return [...cleaned, { id: userMsgId, text: textToSend, sender: "user" }];
    });
    
    setInput(""); // Clear input
    // Note: Scroll is handled by onContentSizeChange in the new UI, but logic remains safe
    setIsAiTyping(true);

    try {
      // 2. NETWORK: Call n8n Service
      // ---------------------------------------------------------
      const aiResponseText = await NutritionAiService.sendMessage(textToSend);
      // ---------------------------------------------------------

      // 3. UI: Add AI Response
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          text: aiResponseText,
          sender: "ai",
          // Preserved your original logic: false means replies hide after sending.
          // If you want them to show up again, change this to true.
          showQuickReplies: false 
        }
      ]);

    } catch (error) {
      // Error Handling
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          text: "Sorry, I couldn't connect to the AI server. Please check your network connection.",
          sender: "ai"
        }
      ]);
      Alert.alert("Connection Error", "Ensure your n8n server is running and the IP address is correct.");
    } finally {
      setIsAiTyping(false);
    }
  };
  
  // --- Quick Replies Component (Your Options + New Style) ---
  const QuickReplyButtons = ({ onSelect }: { onSelect: (text: string) => void }) => (
    <View style={styles.quickReplyContainer}>
      <Text style={styles.quickReplyLabel}>Suggested Actions:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 42 }}>
          <TouchableOpacity style={styles.quickReplyButton} onPress={() => onSelect("How am I doing with my goal?")}>
            <Text style={styles.quickReplyText}>📊 Status Check</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickReplyButton} onPress={() => onSelect("Suggest a healthy meal")}>
            <Text style={styles.quickReplyText}>🥗 Suggest Meal</Text>
          </TouchableOpacity>
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          onContentSizeChange={scrollToBottom}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.dateSeparator}>Today</Text>

          {messages.map((msg, index) => {
            const isAi = msg.sender === "ai";
            return (
            <View key={msg.id} style={{ marginBottom: 16 }}>
                {/* Message Row */}
                <View style={[styles.messageRow, isAi ? styles.rowLeft : styles.rowRight]}>
                    
                    {/* AI Avatar */}
                    {isAi && (
                        <View style={styles.avatarContainer}>
                            <Ionicons name="sparkles" size={14} color="#fff" />
                        </View>
                    )}

                    {/* Bubble */}
                    <View
                        style={[
                        styles.messageBubble,
                        isAi ? styles.aiBubble : styles.userBubble,
                        ]}
                    >
                        <Text style={isAi ? styles.aiMessageText : styles.userMessageText}>
                        {msg.text}
                        </Text>
                    </View>
                </View>

                {/* Quick Replies */}
                {isAi && msg.showQuickReplies && index === messages.length - 1 && (
                     <QuickReplyButtons onSelect={(text) => handleSend(text)} />
                )}
            </View>
            );
          })}
          
          {/* Typing Indicator */}
          {isAiTyping && (
             <View style={[styles.messageRow, styles.rowLeft]}>
                 <View style={styles.avatarContainer}>
                    <Ionicons name="sparkles" size={14} color="#fff" />
                </View>
                <View style={[styles.messageBubble, styles.aiBubble, { paddingVertical: 12, width: 60 }]}>
                     <ActivityIndicator size="small" color={THEME_COLOR} />
                </View>
             </View>
          )}
        </ScrollView>

        {/* --- MODERN FLOATING INPUT --- */}
        <View style={styles.inputWrapper}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.textInput}
                    placeholder="Ask your AI assistant..."
                    placeholderTextColor={TEXT_GRAY}
                    value={input}
                    onChangeText={setInput}
                    multiline
                />
                <TouchableOpacity
                    style={[
                    styles.sendButton,
                    (input.trim() === "" || isAiTyping) && styles.sendButtonDisabled,
                    ]}
                    onPress={() => handleSend()}
                    disabled={input.trim() === "" || isAiTyping}
                >
                    <Ionicons name="send" size={18} color="#fff" style={{ marginLeft: 2 }} />
                </TouchableOpacity>
            </View>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- NEW STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  
  // Header
  backButton: { padding: 8 },
  headerTitleContainer: { alignItems: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '700', color: TEXT_DARK },
  statusContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4CD964', marginRight: 5 },
  statusText: { fontSize: 11, color: TEXT_GRAY, fontWeight: '500' },
  headerIconRight: { padding: 8 },

  // Scroll
  scrollContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 20 },
  dateSeparator: { textAlign: 'center', color: TEXT_GRAY, fontSize: 11, marginBottom: 20, fontWeight: '500', opacity: 0.7 },

  // Rows
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 8 },
  rowLeft: { justifyContent: 'flex-start' },
  rowRight: { justifyContent: 'flex-end' },

  // Avatar
  avatarContainer: {
      width: 32, height: 32, borderRadius: 16,
      backgroundColor: THEME_COLOR,
      justifyContent: 'center', alignItems: 'center',
      marginRight: 10,
      marginBottom: 4,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 4,
  },

  // Bubbles
  messageBubble: {
      maxWidth: "75%",
      paddingHorizontal: 18,
      paddingVertical: 14,
      borderRadius: 22,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
  },
  userBubble: {
      backgroundColor: USER_BUBBLE_BG,
      borderBottomRightRadius: 4,
  },
  aiBubble: {
      backgroundColor: AI_BUBBLE_BG,
      borderBottomLeftRadius: 4,
  },
  userMessageText: { fontSize: 15, color: "#fff", lineHeight: 22 },
  aiMessageText: { fontSize: 15, color: TEXT_DARK, lineHeight: 22 },

  // Quick Replies (Modern Chips)
  quickReplyContainer: { marginTop: 4, marginBottom: 12 },
  quickReplyLabel: { fontSize: 11, color: TEXT_GRAY, marginLeft: 42, marginBottom: 8, fontWeight: '600' },
  quickReplyButton: {
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#E0E0E0',
      borderRadius: 20,
      paddingVertical: 8,
      paddingHorizontal: 16,
      marginRight: 8,
      marginBottom: 2,
      elevation: 1,
  },
  quickReplyText: { color: THEME_COLOR, fontSize: 13, fontWeight: '600' },

  // Input (Floating Capsule)
  inputWrapper: {
      backgroundColor: 'transparent',
      paddingHorizontal: 16,
      paddingVertical: 12,
      paddingBottom: Platform.OS === 'ios' ? 0 : 20,
  },
  inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#fff",
      borderRadius: 30,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderWidth: 1,
      borderColor: '#E8E8E8',
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 4,
  },
  textInput: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 10,
      fontSize: 15,
      maxHeight: 100,
      color: TEXT_DARK,
  },
  sendButton: {
      width: 40, height: 40,
      borderRadius: 20,
      backgroundColor: THEME_COLOR,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 4,
  },
  sendButtonDisabled: { backgroundColor: '#D1D1D6' },
});