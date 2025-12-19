import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  SafeAreaView,
} from "react-native";


import colors from "../../constants/colors";
import VectorIcon from "../../utils/VectorIcon";
import PasswordField from "../../components/PasswordField";
import Header from "../../components/Header";
import { post } from "../../utils/network/Network";
import { showSuccess,showError } from "../../utils/Message";
import { validatePassword } from "../../../utils/Validators";
import Loader from "../../components/Loader";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ChangePasswordScreen: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
   const [loading, setLoading] = useState(false);
   const insets=useSafeAreaInsets();

  const handleSave = async() => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showError('Please fill all fields.')
      return false;
    }
    if (newPassword !== confirmPassword) {
      showError("New password and confirm password do not match.")
      return false;
    }
    if (newPassword.length < 6) {
      showError("Password must be at least 6 characters.")
      return false;
    }
    const validPass = validatePassword(newPassword)
    if (validPass) {
      showError(validPass)
      return false;
    }
  
    try {
      setLoading(true);
      const result = await post('auth/password-change', { current_password: currentPassword,new_password:newPassword,new_password_confirmation:confirmPassword });
      setLoading(false);
      if (result.data.status) {
        showSuccess(result.data.message);
      }
    } catch (error:any) {
      console.log(error?.response?.data.message,error.response.status)
      setLoading(false);
      if (
        (error.response && error.response.status === 500) ||
        error.response.status === 422 ||error.response.status === 403
      ) {
        showError(error?.response?.data.message);
      }
    }
  };

  return (
    <SafeAreaView style={{flex:1,paddingBottom:insets.bottom,paddingTop:insets.top}}>
      <Header title="Change Password" />
      <Loader visible={loading} />
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header with icon */}
      <View style={styles.headerWrapper}>
        <VectorIcon
          set="material"
          name="lock-reset"
          size={40}
          color={colors.primary}
          style={{ marginRight: 10 }}
        />
        <View>
          <Text style={styles.header}>Change Password</Text>
        </View>
      </View>

      {/* Current Password */}
      <PasswordField
        label="Current Password"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        placeholder="Enter current password"
      />

      {/* New Password */}
      <PasswordField
        label="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="Enter new password"
      />

      {/* Confirm Password */}
      <PasswordField
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Re-enter new password"
      />

      {/* Save Button with icon */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <VectorIcon
          set="material"
          name="check-circle"
          size={22}
          color={colors.white}
          style={{ marginRight: 8 }}
        />
        <Text style={styles.saveText}>Change Password</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
};

export default ChangePasswordScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
    padding: 20,
  },
  headerWrapper: {
    marginTop:20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.primary,
  },
  subHeader: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 4,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  saveText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
