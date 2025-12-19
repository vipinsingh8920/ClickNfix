import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import colors from "../constants/colors";
import VectorIcon from "../utils/VectorIcon";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import COLORS from "../view/chat/component/Colors";

interface TextAreaProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  iconType?: string;
  iconName?: string;
  required?: boolean;
  numberOfLines?: number;
}

const TextArea: React.FC<TextAreaProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  iconType = "material",
  iconName = "message",
  required = false,
  numberOfLines = 5,
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}
      <View style={styles.inputWrapper}>
        <VectorIcon
          set={iconType}
          name={iconName}
          size={responsiveFontSize(3.5)}
          color={COLORS.darkGray}
          style={styles.icon}
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          style={[styles.input, { height: numberOfLines * 22 }]}
          numberOfLines={numberOfLines}
          multiline
          textAlignVertical="top"
        />
      </View>
    </View>
  );
};

export default TextArea;

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: {
    color: colors.secondary,
    marginBottom: 6,
    fontWeight: "500",
    fontSize: responsiveFontSize(2.2),
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray,
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  icon: {
    marginRight: 10,
    marginTop: 5,
  },
  input: {
    flex: 1,
    fontSize: responsiveFontSize(2.3),
    color: colors.dark,
    paddingVertical: 8,
  },
  required: {
    color: colors.danger,
  },
});
