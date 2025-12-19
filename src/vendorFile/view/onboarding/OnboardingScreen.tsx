import React, { useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Dimensions,
} from 'react-native';
import OnboardingSlide from './components/OnboardingSlide';
import PaginationDots from './components/PaginationDots';
import NavControls from './components/NavControls';
import AuthButtons from './components/AuthButtons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Welcome to',
    title2: 'logo',
    subtitle: 'Book reliable services at your fingertips',
    image: require('../../assets/image/onboard.png'),
  },
  {
    id: '2',
    title: 'Fast & Trusted',
    title2: 'Professional Help',
    subtitle: 'Skilled technicians, just a tap away.',
    image: require('../../assets/image/onboard.png'),
  },
  {
    id: '3',
    title: 'Secure Payments',
    title2: 'Hassle Free',
    subtitle: 'Easy checkout and transparent pricing.',
    image: require('../../assets/image/onboard.png'),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatRef = useRef(null);
  const navigation:any = useNavigation();
const insets=useSafeAreaInsets();

  const handleScroll = (e:any)=> {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

 const onSkip = () => {
  navigation.navigate('LoginScreen')
 }
  
  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      flatRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('LoginScreen')
    }
  };

  return (
    <View style={[styles.wrapper,{marginBottom:insets.bottom-20}]}>
      <SafeAreaView style={styles.safe}>
      

        <FlatList
          ref={flatRef}
          data={slides}
          keyExtractor={item => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <OnboardingSlide
              title={item.title}
              title2={item.title2}
              subtitle={item.subtitle}
              image={item.image}
            />
          )}
        />

        <PaginationDots total={slides.length} activeIndex={currentIndex} />

        <NavControls
          onSkip={onSkip}
          onNext={goNext}
          isLast={currentIndex === slides.length - 1}
        />

        <AuthButtons  onLogin={() => navigation.navigate('LoginScreen')} onRegister={() => navigation.navigate('RegisterScreen')} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
});
