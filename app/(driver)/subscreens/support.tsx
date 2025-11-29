import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// --- Color Palette ---
const COLORS = {
    primary: "#4B0082",
    accent: "#7A52AA",
    background: "#F2F4F8",
    card: "#FFFFFF",
    text: "#1F2937",
    muted: "#6B7280",
    subtle: "#E0E3EB",
    border: "#D1D5DB",
};

interface Message {
    sender: string;
    text: string;
}

interface ChatState {
    chat: Message[];
    ai: Message[];
}

const STORAGE_KEYS = {
    CHAT_DATA: '@support_chat_data',
    LAST_CHAT_TYPE: '@support_last_chat_type',
};

export default function SupportScreen() {
    const [chatType, setChatType] = useState<"chat" | "ai" | null>(null);
    const [message, setMessage] = useState("");
    const [chatData, setChatData] = useState<ChatState>({ chat: [], ai: [] });
    const [isLoading, setIsLoading] = useState(false);
    const [isInitializing, setIsInitializing] = useState(true);
    const chatListRef = useRef<ScrollView>(null);

    // Load persisted data on mount
    useEffect(() => {
        loadPersistedData();
    }, []);

    // Save chat data whenever it changes
    useEffect(() => {
        if (!isInitializing) {
            saveChatData();
        }
    }, [chatData]);

    // Save last selected chat type whenever it changes
    useEffect(() => {
        if (chatType && !isInitializing) {
            saveLastChatType(chatType);
        }
    }, [chatType]);

    const loadPersistedData = async () => {
        try {
            // Load chat history
            const savedChatData = await AsyncStorage.getItem(STORAGE_KEYS.CHAT_DATA);
            if (savedChatData) {
                setChatData(JSON.parse(savedChatData));
            }

            // Load last selected chat type
            const savedChatType = await AsyncStorage.getItem(STORAGE_KEYS.LAST_CHAT_TYPE);
            if (savedChatType && (savedChatType === 'chat' || savedChatType === 'ai')) {
                setChatType(savedChatType);
            }
        } catch (error) {
            console.error('Failed to load persisted data:', error);
        } finally {
            setIsInitializing(false);
        }
    };

    const saveChatData = async () => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.CHAT_DATA, JSON.stringify(chatData));
        } catch (error) {
            console.error('Failed to save chat data:', error);
        }
    };

    const saveLastChatType = async (type: "chat" | "ai") => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.LAST_CHAT_TYPE, type);
        } catch (error) {
            console.error('Failed to save last chat type:', error);
        }
    };

    // Get the current chat history based on the selected type
    const historyToDisplay = useMemo(() => {
        return chatType ? chatData[chatType] : [];
    }, [chatType, chatData]);

    // Auto-scroll when history changes
    useEffect(() => {
        if (historyToDisplay.length > 0) {
            setTimeout(() => {
                chatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [historyToDisplay.length]);

    const handleSend = async () => {
        if (!chatType || !message.trim() || isLoading) return;

        const userMessage: Message = { sender: "You", text: message.trim() };
        const currentChatType = chatType;

        // Add user's message to the correct history array
        setChatData(prev => ({
            ...prev,
            [currentChatType]: [...prev[currentChatType], userMessage]
        }));
        setMessage("");
        setIsLoading(true);

        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            let botResponse: Message;

            if (currentChatType === "ai") {
                botResponse = {
                    sender: "AI Assistant 🤖",
                    text: "I am the NativePOS AI Assistant. I can quickly answer FAQs about inventory, reporting, and terminal setup. What issue are you experiencing today?"
                };
            } else {
                botResponse = {
                    sender: "Support Team 💬",
                    text: "Thank you for contacting our support team! We have successfully created a ticket for your inquiry. A human agent will review and respond to you via email within 3 business days. 📧"
                };
            }

            // Add bot's response to the correct history array
            setChatData(prev => ({
                ...prev,
                [currentChatType]: [...prev[currentChatType], botResponse]
            }));

        } catch (error) {
            console.error("Simulated send failed:", error);
            const errorMsg = { sender: "System", text: "Sorry, an internal error occurred while generating a response." };
            setChatData(prev => ({
                ...prev,
                [currentChatType]: [...prev[currentChatType], errorMsg]
            }));
        } finally {
            setIsLoading(false);
        }
    };

    const handleTypeChange = (type: "chat" | "ai") => {
        setChatType(type);
    };

    // Clear all chat history (optional - add a button for this if needed)
    const clearAllHistory = async () => {
        try {
            await AsyncStorage.multiRemove([STORAGE_KEYS.CHAT_DATA, STORAGE_KEYS.LAST_CHAT_TYPE]);
            setChatData({ chat: [], ai: [] });
            setChatType(null);
        } catch (error) {
            console.error('Failed to clear history:', error);
        }
    };

    if (isInitializing) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={{ marginTop: 10, color: COLORS.muted }}>Loading...</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        >

            {/* Support Type Options - 2 COLUMNS */}
            <View style={styles.optionRow}>
                <TouchableOpacity
                    style={[
                        styles.optionBtn,
                        chatType === "chat" && styles.optionSelected,
                    ]}
                    onPress={() => handleTypeChange("chat")}
                >
                    <Ionicons
                        name="chatbubbles-outline"
                        size={22}
                        color={chatType === "chat" ? COLORS.primary : COLORS.text}
                    />
                    <Text
                        style={[
                            styles.optionText,
                            chatType === "chat" && styles.optionTextSelected,
                        ]}
                    >
                        Chat Support (3 Days)
                    </Text>
                    {chatData.chat.length > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{chatData.chat.length}</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.optionBtn,
                        chatType === "ai" && styles.optionSelected,
                    ]}
                    onPress={() => handleTypeChange("ai")}
                >
                    <Ionicons
                        name="sparkles-outline"
                        size={22}
                        color={chatType === "ai" ? COLORS.primary : COLORS.text}
                    />
                    <Text
                        style={[
                            styles.optionText,
                            chatType === "ai" && styles.optionTextSelected,
                        ]}
                    >
                        AI Chat (Immediate)
                    </Text>
                    {chatData.ai.length > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{chatData.ai.length}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            {/* Chat Section */}
            {chatType && (
                <View style={styles.chatContainer}>
                    <View style={styles.chatTitleRow}>
                        <Text style={styles.chatTitle}>
                            {chatType === "ai" ? "AI Assistant Chat" : "Human Support Chat"}
                        </Text>
                        {historyToDisplay.length > 0 && (
                            <TouchableOpacity
                                onPress={() => {
                                    setChatData(prev => ({
                                        ...prev,
                                        [chatType]: []
                                    }));
                                }}
                                style={styles.clearBtn}
                            >
                                <Ionicons name="trash-outline" size={16} color={COLORS.muted} />
                                <Text style={styles.clearBtnText}>Clear</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <ScrollView
                        style={styles.chatBox}
                        ref={chatListRef}
                        contentContainerStyle={styles.chatBoxContent}
                    >
                        {historyToDisplay.length === 0 && !isLoading && (
                            <View style={styles.emptyState}>
                                <Ionicons 
                                    name={chatType === "ai" ? "sparkles-outline" : "chatbubbles-outline"} 
                                    size={48} 
                                    color={COLORS.subtle} 
                                />
                                <Text style={styles.emptyStateText}>
                                    {chatType === "ai" 
                                        ? "Start chatting with our AI Assistant" 
                                        : "Send a message to our support team"}
                                </Text>
                            </View>
                        )}
                        
                        {historyToDisplay.map((msg, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.messageBubble,
                                    msg.sender === "You"
                                        ? styles.userBubble
                                        : styles.botBubble,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.messageText,
                                        msg.sender === "You"
                                            ? styles.userText
                                            : styles.botText,
                                    ]}
                                >
                                    {msg.text}
                                </Text>
                            </View>
                        ))}
                        
                        {isLoading && (
                            <View style={[styles.messageBubble, styles.botBubble]}>
                                <ActivityIndicator size="small" color={COLORS.muted} />
                            </View>
                        )}
                    </ScrollView>

                    <View style={styles.inputRow}>
                        <TextInput
                            placeholder="Type your message..."
                            multiline
                            style={styles.input}
                            value={message}
                            onChangeText={setMessage}
                            editable={!isLoading}
                        />
                        <TouchableOpacity
                            style={[
                                styles.sendBtn,
                                (isLoading || !message.trim()) && styles.sendBtnDisabled,
                            ]}
                            onPress={handleSend}
                            disabled={isLoading || !message.trim()}
                        >
                            {isLoading ? (
                                <ActivityIndicator size="small" color={COLORS.card} />
                            ) : (
                                <Ionicons name="send-outline" size={20} color={COLORS.card} />
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: 30,
    },
    optionRow: {
        flexDirection: "row",
        gap: 12,
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    optionBtn: {
        flex: 1,
        backgroundColor: COLORS.card,
        borderRadius: 12,
        alignItems: "center",
        padding: 14,
        borderWidth: 1.5,
        borderColor: COLORS.subtle,
        gap: 8,
        position: 'relative',
    },
    optionSelected: {
        borderColor: COLORS.primary,
        backgroundColor: "#EDE9FE",
    },
    optionText: {
        fontSize: 14,
        color: COLORS.text,
        fontWeight: "600",
        textAlign: 'center',
    },
    optionTextSelected: {
        color: COLORS.primary,
        fontWeight: "700",
    },
    badge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: COLORS.primary,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    badgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    chatContainer: {
        flex: 1,
        backgroundColor: COLORS.card,
        borderTopWidth: 1,
        borderTopColor: COLORS.subtle,
        paddingTop: 12,
    },
    chatTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 10,
    },
    chatTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.primary,
    },
    clearBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        padding: 6,
    },
    clearBtnText: {
        fontSize: 13,
        color: COLORS.muted,
        fontWeight: '600',
    },
    chatBox: {
        flex: 1,
        backgroundColor: "#FAFAFA",
    },
    chatBoxContent: {
        padding: 12,
        flexGrow: 1,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    emptyStateText: {
        marginTop: 12,
        fontSize: 15,
        color: COLORS.muted,
        textAlign: 'center',
    },
    messageBubble: {
        padding: 12,
        borderRadius: 12,
        marginVertical: 5,
        maxWidth: "80%",
    },
    userBubble: {
        backgroundColor: COLORS.primary,
        alignSelf: "flex-end",
        borderTopRightRadius: 2,
    },
    botBubble: {
        backgroundColor: COLORS.subtle,
        alignSelf: "flex-start",
        borderTopLeftRadius: 2,
    },
    messageText: { 
        fontSize: 15, 
        lineHeight: 20 
    },
    userText: { 
        color: "#fff" 
    },
    botText: { 
        color: COLORS.text 
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        padding: 8,
        backgroundColor: COLORS.card,
    },
    input: {
        flex: 1,
        padding: 10,
        minHeight: 40,
        maxHeight: 120,
        color: COLORS.text,
        backgroundColor: COLORS.subtle,
        borderRadius: 20,
        paddingHorizontal: 16,
        fontSize: 15,
    },
    sendBtn: {
        backgroundColor: COLORS.primary,
        padding: 10,
        borderRadius: 50,
        marginLeft: 8,
        justifyContent: "center",
        alignItems: "center",
        width: 40,
        height: 40,
    },
    sendBtnDisabled: {
        opacity: 0.6,
    },
});