import { useAuth, User, UserType } from '@/contexts/AuthContext'; // ✅ Import User at UserType
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import {
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import LottieView from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal, // ✅ Added for keyboard fix
  Platform, // ✅ Added for keyboard fix
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { auth, db } from '../firebaseConfig';

const RECENT_EMAILS_KEY = '@recent_emails';
const MAX_RECENT_EMAILS = 5;

// --- HELPERS (PRESERVED) ---
const saveRecentEmail = async (emailToSave: string) => {
  try {
    const stored = await AsyncStorage.getItem(RECENT_EMAILS_KEY);
    let recentEmails: string[] = stored ? JSON.parse(stored) : [];
    
    let updatedEmails = [emailToSave];
    const filtered = recentEmails.filter((e) => e !== emailToSave);
    updatedEmails = [...updatedEmails, ...filtered].slice(0, MAX_RECENT_EMAILS);
    
    await AsyncStorage.setItem(RECENT_EMAILS_KEY, JSON.stringify(updatedEmails));
    return updatedEmails;
  } catch (error) {
    console.log('Error saving recent email:', error);
    return [];
  }
};

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [selectedUserType, setSelectedUserType] = useState<UserType>('USER');
  const [loading, setLoading] = useState(false);
  const [recentEmails, setRecentEmails] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // ✅ Kunin ang tamang functions galing sa context
  const { login, setUserData, user, isLoading: isAuthLoading } = useAuth();

  // Load recent emails when component mounts
  useEffect(() => {
    loadRecentEmails();
  }, []);

  const loadRecentEmails = async () => {
    try {
      const stored = await AsyncStorage.getItem(RECENT_EMAILS_KEY);
      if (stored) setRecentEmails(JSON.parse(stored));
    } catch (error) {
      console.log('Error loading recent emails:', error);
    }
  };

  const handleSaveRecentEmail = async (emailToSave: string) => {
    const updatedEmails = await saveRecentEmail(emailToSave);
    setRecentEmails(updatedEmails);
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setShowSuggestions(text.length > 0 && recentEmails.length > 0 && isLogin);
  };

  const selectEmail = (selectedEmail: string) => {
    setEmail(selectedEmail);
    setShowSuggestions(false);
  };

  const getFilteredEmails = () => {
    if (!email) return recentEmails;
    return recentEmails.filter((e) => e.toLowerCase().includes(email.toLowerCase()));
  };

  // Redirect if already logged in
  if (user && !isAuthLoading) {
    if (user.type === 'USER') return <Redirect href="../../(user)/home" />;
    if (user.type === 'SELLER') return <Redirect href="../../(seller)/dashboard" />;
    if (user.type === 'DRIVER') return <Redirect href="../../(driver)/home" />;
  }

  // 🔥 Lottie Loading Modal Component (Updated Style)
  const LoadingModal = () => (
    <Modal transparent={true} visible={loading || isAuthLoading} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.lottieWrapper}>
            <LottieView
                source={require('../assets/lottie/loading_logo.json')}
                autoPlay
                loop
                style={styles.modalAnimation}
            />
          </View>
          <Text style={styles.modalTitle}>Just a moment</Text>
          <Text style={styles.modalText}>{isAuthLoading ? 'Authenticating...' : 'Processing request...'}</Text>
        </View>
      </View>
    </Modal>
  );

  // --- AUTH LOGIC (PRESERVED 100%) ---
  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!isLogin && !username.trim()) {
      Alert.alert('Error', 'Please enter a username');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password); 
        await handleSaveRecentEmail(email);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        const newUser: User = {
          id: userCredential.user.uid,
          username: username.trim(),
          name: username.trim(),
          email: email,
          type: selectedUserType,
        };

        await setDoc(doc(db, 'users', userCredential.user.uid), {
          ...newUser,
          createdAt: new Date().toISOString(),
        });
        
        await handleSaveRecentEmail(email);
        setUserData(newUser); 
        
        Alert.alert('Success', `Account created as ${selectedUserType}!`);
      }
    } catch (error: any) {
      const messages: Record<string, string> = {
        'auth/email-already-in-use': 'That email address is already in use!',
        'auth/invalid-email': 'That email address is invalid!',
        'auth/weak-password': 'Password should be at least 6 characters',
        'auth/user-not-found': 'No user found with this email',
        'auth/wrong-password': 'Wrong password',
        'auth/invalid-credential': 'Invalid email or password',
      };
      Alert.alert('Error', messages[error.code] || error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // --- COMPONENTS ---
  const UserTypeButton = ({
    type,
    label,
    description,
  }: {
    type: UserType;
    label: string;
    description: string;
  }) => (
    <TouchableOpacity
      style={[styles.userTypeButton, selectedUserType === type && styles.userTypeButtonSelected]}
      onPress={() => setSelectedUserType(type)}
      activeOpacity={0.7}
    >
      <View style={styles.userTypeContent}>
        <Text style={[styles.userTypeLabel, selectedUserType === type && styles.userTypeLabelSelected]}>
          {label}
        </Text>
        <Text style={styles.userTypeDescription} numberOfLines={1}>
          {description}
        </Text>
      </View>
      
      {/* Custom Radio */}
      <View style={[styles.radioOuter, selectedUserType === type && styles.radioOuterSelected]}>
         {selectedUserType === type && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <LoadingModal />
      
      {/* ✅ KEYBOARD AVOIDING VIEW: Ito ang susi para hindi matakpan ang inputs */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            
            {/* Header / Logo Section */}
            <View style={styles.headerSection}>
                <View style={styles.logoContainer}>
                    <LottieView
                        source={require('../assets/lottie/login_logo.json')}
                        autoPlay
                        loop
                        style={styles.logoAnimation}
                    />
                </View>
                <Text style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</Text>
                <Text style={styles.subtitle}>
                    {isLogin ? 'Sign in to continue to INSTAfood' : 'Join us and start ordering or selling today'}
                </Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
                
                {/* Username (Signup Only) */}
                {!isLogin && (
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Username</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. JuanDelacruz"
                            value={username}
                            onChangeText={setUsername}
                            autoCapitalize="none"
                            editable={!loading}
                            placeholderTextColor="#A0A0A0"
                        />
                    </View>
                )}

                {/* Email Input */}
                <View style={[styles.inputGroup, { zIndex: 10 }]}>
                    <Text style={styles.inputLabel}>Email Address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="juan@example.com"
                        value={email}
                        onChangeText={handleEmailChange}
                        onFocus={() => setShowSuggestions(recentEmails.length > 0 && isLogin)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!loading}
                        placeholderTextColor="#A0A0A0"
                    />
                    
                    {/* Email Suggestions */}
                    {showSuggestions && isLogin && getFilteredEmails().length > 0 && (
                    <View style={styles.suggestionsContainer}>
                        {getFilteredEmails().map((suggestedEmail, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.suggestionItem}
                            onPress={() => selectEmail(suggestedEmail)}
                        >
                            <Text style={styles.suggestionText}>{suggestedEmail}</Text>
                        </TouchableOpacity>
                        ))}
                    </View>
                    )}
                </View>

                {/* Password Input */}
                <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        editable={!loading}
                        placeholderTextColor="#A0A0A0"
                    />
                </View>

                {/* User Type Selection (Signup Only) */}
                {!isLogin && (
                    <View style={styles.userTypeContainer}>
                        <Text style={styles.sectionLabel}>I want to join as a:</Text>
                        <UserTypeButton type="USER" label="Customer" description="Order food & track deliveries" />
                        <UserTypeButton type="SELLER" label="Merchant" description="Sell food & manage store" />
                        <UserTypeButton type="DRIVER" label="Driver" description="Deliver orders & earn" />
                    </View>
                )}

                {/* Action Button */}
                <TouchableOpacity
                    style={[styles.mainButton, (loading || isAuthLoading) && styles.mainButtonDisabled]}
                    onPress={handleAuth}
                    disabled={loading || isAuthLoading}
                    activeOpacity={0.8}
                >
                    {(loading || isAuthLoading) ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.mainButtonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
                    )}
                </TouchableOpacity>

                {/* Toggle Login/Signup */}
                <TouchableOpacity
                    onPress={() => {
                        setIsLogin(!isLogin);
                        setUsername('');
                        setShowSuggestions(false);
                    }}
                    style={styles.toggleContainer}
                    disabled={loading || isAuthLoading}
                >
                    <Text style={styles.toggleTextGray}>
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <Text style={styles.toggleTextBold}>{isLogin ? "Sign Up" : "Login"}</Text>
                    </Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// === PROFESSIONAL STYLES ===
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
    justifyContent: 'center', // Helps center content on larger screens
  },

  // --- HEADER SECTION ---
  headerSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  logoContainer: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -20, // Adjust spacing due to lottie padding
  },
  logoAnimation: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    maxWidth: '80%',
    lineHeight: 22,
  },

  // --- FORM SECTION ---
  formSection: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 16,
    position: 'relative',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#F3F4F6', // Modern light gray background
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: 'transparent', // Cleaner look, add border on focus if needed
  },
  
  // --- SUGGESTIONS ---
  suggestionsContainer: {
    position: 'absolute',
    top: 85, // Below input
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
    zIndex: 100,
    overflow: 'hidden',
  },
  suggestionItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  suggestionText: {
    fontSize: 15,
    color: '#374151',
  },

  // --- USER TYPE SELECTOR ---
  userTypeContainer: {
    marginTop: 10,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    marginLeft: 4,
  },
  userTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  userTypeButtonSelected: {
    borderColor: '#4B0082',
    backgroundColor: '#F5F3FF', // Very light purple
  },
  userTypeContent: {
    flex: 1,
  },
  userTypeLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  userTypeLabelSelected: {
    color: '#4B0082',
  },
  userTypeDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  radioOuterSelected: {
    borderColor: '#4B0082',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4B0082',
  },

  // --- BUTTONS ---
  mainButton: {
    backgroundColor: '#4B0082',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#4B0082',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  mainButtonDisabled: {
    backgroundColor: '#9CA3AF',
    shadowOpacity: 0,
    elevation: 0,
  },
  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  toggleContainer: {
    marginTop: 24,
    alignItems: 'center',
    padding: 10,
  },
  toggleTextGray: {
    color: '#6B7280',
    fontSize: 14,
  },
  toggleTextBold: {
    color: '#4B0082',
    fontWeight: '700',
  },

  // --- MODAL ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)', // Darker overlay
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  lottieWrapper: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  modalAnimation: {
    width: '100%',
    height: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  modalText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
  },
});