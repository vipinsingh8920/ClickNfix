import React from 'react';
import { StyleSheet, Text, SafeAreaView, View } from 'react-native';
import Lottie from 'lottie-react-native';
import { coming_soon_lottie } from '../config/Constants';
import CustomHeader from '../components/CustomHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const ComingSoon = ({navigation}) => {
  const insets=useSafeAreaInsets();
  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <CustomHeader title="Coming Soon" onBackPress={() => navigation.goBack()} />

        <View style={{flex:1,justifyContent:"center"}}>
      <View style={styles.animationContainer}>
        <Lottie
          source={coming_soon_lottie}
          autoPlay
          loop
          style={styles.lottie}
        />
        <Text style={styles.text}>Coming Soon...</Text>
      </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  animationContainer: { alignItems: 'center' },
  lottie: { width: 250, height: 250 },
  text: { marginTop: 20, fontSize: 18, fontWeight: '500', color: '#333' },
});

export default ComingSoon;
