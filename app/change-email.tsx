import { useAuth } from "@/contexts/AuthContext";
import { auth, db } from "@/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updateEmail
} from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  primary: "#6C63FF",
  secondary: "#8E87FF",
  background: "#F8F9FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  gray: "#6B7280",
  border: "#E5E7EB",
  danger: "#EF4444",
};

const ChangeEmailScreen: React.FC = () => {
  const router = useRouter();
  const { user, updateUser } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangeEmail = async () => {
    // Validation
    if (!currentPassword || !newEmail || !confirmEmail) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (newEmail !== confirmEmail) {
      Alert.alert("Error", "New email addresses don't match");
      return;
    }

    if (newEmail === user?.email) {
      Alert.alert("Error", "New email is the same as current email");
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const currentUser = auth.currentUser;
      
      if (!currentUser || !user?.email) {
        Alert.alert("Error", "User not authenticated");
        setLoading(false);
        return;
      }

      // Step 1: Re-authenticate user with current password
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );

      await reauthenticateWithCredential(currentUser, credential);

      // Step 2: Update email in Firebase Authentication
      await updateEmail(currentUser, newEmail);

      // Step 3: Update email in Firestore
      await updateDoc(doc(db, "users", user.id), {
        email: newEmail,
        updatedAt: new Date().toISOString(),
      });

      // Step 4: Update local context
      if (updateUser) {
        updateUser({
          ...user,
          email: newEmail,
        });
      }

      Alert.alert(
        "Success!",
        "✅ Email address updated successfully! Please log in again with your new email.",
        [
          {
            text: "OK",
            onPress: () => router.replace("../../(user)/profile"),
          },
        ]
      );

    } catch (error: any) {
      console.error("Change email error:", error);

      if (error.code === "auth/wrong-password") {
        Alert.alert("Error", "Incorrect current password");
      } else if (error.code === "auth/email-already-in-use") {
        Alert.alert("Error", "This email is already in use by another account");
      } else if (error.code === "auth/invalid-email") {
        Alert.alert("Error", "Invalid email format");
      } else if (error.code === "auth/requires-recent-login") {
        Alert.alert(
          "Security Check Required",
          "For security reasons, please log out and log in again before changing your email"
        );
      } else {
        Alert.alert("Error", error.message || "Failed to update email");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* ===== APP BAR ===== */}
      <View style={styles.appBar}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>Change Email</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ===== INFO CARD ===== */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
            For security reasons, you'll need to verify your current password before changing your email address.
          </Text>
        </View>

        {/* ===== CURRENT EMAIL ===== */}
        <View style={styles.currentEmailCard}>
          <Text style={styles.label}>Current Email</Text>
          <Text style={styles.currentEmail}>{user?.email}</Text>
        </View>

        {/* ===== FORM ===== */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Current Password</Text>
            <TextInput
              style={styles.input}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Enter your current password"
              secureTextEntry
              placeholderTextColor="#A0A0A0"
              editable={!loading}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>New Email Address</Text>
            <TextInput
              style={styles.input}
              value={newEmail}
              onChangeText={setNewEmail}
              placeholder="Enter new email address"
              keyboardType="email-address"
              placeholderTextColor="#A0A0A0"
              editable={!loading}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Confirm New Email</Text>
            <TextInput
              style={styles.input}
              value={confirmEmail}
              onChangeText={setConfirmEmail}
              placeholder="Re-enter new email address"
              keyboardType="email-address"
              placeholderTextColor="#A0A0A0"
              editable={!loading}
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* ===== WARNING ===== */}
        <View style={styles.warningCard}>
          <Ionicons name="warning" size={20} color={COLORS.danger} />
          <Text style={styles.warningText}>
            You'll need to use your new email to log in next time
          </Text>
        </View>

        {/* ===== CHANGE EMAIL BUTTON ===== */}
        <TouchableOpacity
          style={[styles.changeButton, loading && styles.buttonDisabled]}
          activeOpacity={0.8}
          onPress={handleChangeEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="mail" size={20} color="#fff" />
              <Text style={styles.changeButtonText}>Change Email</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ChangeEmailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  backButton: {
    padding: 6,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EEF2FF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "flex-start",
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
  currentEmailCard: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  currentEmail: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  formContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  warningCard: {
    flexDirection: "row",
    backgroundColor: "#FEF2F2",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
    borderLeftWidth: 4,
    borderLeftColor: COLORS.danger,
  },
  warningText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: "#991B1B",
    fontWeight: "500",
  },
  changeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  changeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
});