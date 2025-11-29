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
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F9F9F9";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

export default function EditDriverProfileScreen() {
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
      router.replace('../../(driver)/profile');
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
        username: name.trim(),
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
        { text: 'OK', onPress: () => router.replace('../../(driver)/profile') }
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
        <ActivityIndicator size="large" color={THEME_COLOR} />
        <Text style={{ marginTop: 10, color: TEXT_MUTED }}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.changePhotoButton}>
            <Ionicons name="camera-outline" size={18} color={THEME_COLOR} />
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <Text style={styles.label}>Full Name / Username</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter full name"
          placeholderTextColor={TEXT_MUTED}
          editable={!saving}
        />

        <Text style={styles.label}>Email Address</Text>
        <View style={styles.disabledInputContainer}>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={email}
            editable={false}
            placeholderTextColor={TEXT_MUTED}
          />
          <Ionicons name="lock-closed" size={16} color={TEXT_MUTED} style={styles.lockIcon} />
        </View>
        <Text style={styles.helperText}>Email cannot be changed here for security reasons</Text>

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Enter phone number"
          placeholderTextColor={TEXT_MUTED}
          keyboardType="phone-pad"
          editable={!saving}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
          value={address}
          onChangeText={setAddress}
          placeholder="Enter address"
          placeholderTextColor={TEXT_MUTED}
          multiline
          editable={!saving}
        />

        {/* Save Button */}
        <TouchableOpacity 
          style={[styles.saveButton, saving && styles.saveButtonDisabled]} 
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
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  content: { padding: 20, paddingBottom: 40 },
  avatarSection: { alignItems: "center", marginBottom: 30 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: THEME_COLOR,
  },
  changePhotoButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME_COLOR,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: "600",
    color: THEME_COLOR,
    marginLeft: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT_DARK,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: CARD_BG,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontSize: 15,
    color: TEXT_DARK,
  },
  disabledInputContainer: {
    position: 'relative',
  },
  disabledInput: {
    backgroundColor: "#F0F0F0",
    color: TEXT_MUTED,
  },
  lockIcon: {
    position: 'absolute',
    right: 14,
    top: 14,
  },
  helperText: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginTop: 4,
    fontStyle: 'italic',
  },
  saveButton: {
    backgroundColor: THEME_COLOR,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'center',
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