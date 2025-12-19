import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const WelcomeScreen = () => {
    const navigation:any = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 👋</Text>
      <Text style={styles.subtitle}>Choose your role to continue</Text>

      {/* Customer Button */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#4CAF50' }]}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Home')}
      >
        <Icon name="account" size={35} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>Customer</Text>
      </TouchableOpacity>

      {/* Partner Button */}
      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#2196F3' }]}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('CheckCredentailsScreen')}
      >
        <Icon name="briefcase" size={35} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>Partner</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 40,
  },
  card: {
    width: '85%',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});