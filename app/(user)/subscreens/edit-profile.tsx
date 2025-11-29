import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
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
};

const EditProfileScreen: React.FC = () => {
  const router = useRouter();
  const { user, updateUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load user data from Firestore on mount
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    if (!user?.id) {
      Alert.alert('Error', 'User not logged in');
      router.replace('../../(user)/profile');
      return;
    }

    try {
      setLoading(true);
      const userDoc = await getDoc(doc(db, 'users', user.id));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        setName(userData.name || userData.username || '');
        setEmail(userData.email || '');
        setPhone(userData.phone || '');
        setAddress(userData.address || '');
      }
    } catch (error: any) {
      Alert.alert('Error', 'Failed to load profile data');
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not logged in');
      return;
    }

    try {
      setSaving(true);

      // Update Firestore
      await updateDoc(doc(db, 'users', user.id), {
        name: name.trim(),
        username: name.trim(), // Keep username in sync
        phone: phone.trim(),
        address: address.trim(),
        updatedAt: new Date().toISOString(),
      });

      // Update local auth context
      if (updateUser) {
        updateUser({
          ...user,
          name: name.trim(),
          username: name.trim(),
        });
      }

      Alert.alert('Success', '✅ Profile updated successfully!', [
        { text: 'OK', onPress: () => router.replace('../../(user)/profile') }
      ]);

    } catch (error: any) {
      Alert.alert('Error', 'Failed to save changes. Please try again.');
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ marginTop: 10, color: COLORS.gray }}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ===== SCROLL CONTENT ===== */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ===== PROFILE IMAGE SECTION ===== */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
              }}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editIcon}>
              <Ionicons name="camera" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.username}>{name || 'No name set'}</Text>
          <Text style={styles.userEmail}>{email}</Text>
        </View>

        {/* ===== INPUT FIELDS ===== */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name / Username</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              placeholderTextColor="#A0A0A0"
              editable={!saving}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.disabledInputContainer}>
              <TextInput
                style={[styles.input, styles.disabledInput]}
                value={email}
                editable={false}
                placeholderTextColor="#A0A0A0"
              />
              <Ionicons name="lock-closed" size={16} color={COLORS.gray} style={styles.lockIcon} />
            </View>
            <Text style={styles.helperText}>Email cannot be changed here for security reasons</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              placeholderTextColor="#A0A0A0"
              editable={!saving}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Address</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your address"
              multiline
              placeholderTextColor="#A0A0A0"
              editable={!saving}
            />
          </View>
        </View>

        {/* ===== SAVE BUTTON ===== */}
        <TouchableOpacity
          style={[styles.saveButton, saving && styles.saveButtonDisabled]}
          activeOpacity={0.8}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="save-outline" size={20} color="#fff" />
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // --- SCROLL CONTENT ---
  scrollContent: {
    alignItems: "center",
    paddingBottom: 40,
  },

  // --- PROFILE SECTION ---
  profileSection: {
    alignItems: "center",
    marginVertical: 24,
  },
  profileImageWrapper: {
    position: "relative",
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  editIcon: {
    position: "absolute",
    bottom: 4,
    right: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    padding: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  username: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 10,
  },
  userEmail: {
    color: COLORS.gray,
    fontSize: 14,
  },

  // --- FORM ---
  formContainer: {
    width: "90%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  disabledInputContainer: {
    position: 'relative',
  },
  disabledInput: {
    backgroundColor: "#E8E8E8",
    color: COLORS.gray,
  },
  lockIcon: {
    position: 'absolute',
    right: 14,
    top: 12,
  },
  helperText: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    fontStyle: 'italic',
  },

  // --- SAVE BUTTON ---
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    marginTop: 28,
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
});
//missing authContext.tsx,,, ask claude for it