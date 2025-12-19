import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import Step1Info from './Step1Info';
import Step2Includes from './Step2Includes';
import Step3Excludes from './Step3Excludes';
import Step4Questions from './Step4Questions';
import VectorIcon from '../../../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import colors from '../../../constants/colors';
import Header from '../../../components/Header';
import { validateServiceForm } from './validateForm';
import { showError, showSuccess } from '../../../utils/Message';
import { post } from '../../../utils/network/Network';
import Loader from '../../../components/Loader';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const steps = [
  { label: 'Info', icon: 'person-outline' },
  { label: 'Includes', icon: 'checkmark-circle-outline' },
  { label: 'Excludes', icon: 'close-circle-outline' },
  { label: 'Questions', icon: 'chatbubble-ellipses-outline' },
];

const SCREEN_WIDTH = Dimensions.get('window').width;

const SubService = () => {
  const navigation: any = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const route = useRoute();
  const { categoryId, categoryName } = route.params as {
    categoryId: number;
    categoryName: string;
  };
  const [allData, setFormData] = useState({
    info: { service_type_id: [{ id: categoryId, label: categoryName }] },
    includes: [],
    excludes: [],
    questions: [],
  });

  const insets = useSafeAreaInsets();

  useEffect(() => {
    Animated.timing(progress, {
      toValue: currentStep,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  const handleUpdate = useCallback((stepKey: any, data: any) => {
    setFormData(prev => ({ ...prev, [stepKey]: data }));
  }, []);

  const handleSubmit = async () => {
    try {
      const validationErrors = validateServiceForm(allData.info);
      if (Object.keys(validationErrors).length > 0) {
        const firstErrorKey = Object.keys(validationErrors)[0];
        console.log(firstErrorKey);
        showError(validationErrors[firstErrorKey]);
        return;
      }

      setLoading(true);

      let formData = new FormData();

      if (allData.info.serviceImage) {
        formData.append('serviceImage', {
          uri: allData.info.serviceImage.uri,
          type: allData.info.serviceImage.type,
          name: allData.info.serviceImage.fileName || 'serviceImage.jpg',
        });
      }

      formData.append('allData', JSON.stringify(allData));
console.log('ffff',allData)
      const response = await post('service/services', formData);
console.log('object',response)
      if (response.data.status) {
        showSuccess(response.data.message);
        navigation.goBack();
      }
    } catch (error) {
      console.error('❌ handleSubmit Error:', error);
      setLoading(false);
      // showError(
      //   error.response?.data?.message || "Something went wrong. Please try again."
      // );
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Step1Info
            data={allData.info}
            onChange={data => handleUpdate('info', data)}
          />
        );
      case 1:
        return (
          <Step2Includes
            data={allData.includes}
            onChange={data => handleUpdate('includes', data)}
          />
        );
      case 2:
        return (
          <Step3Excludes
            data={allData.excludes}
            onChange={data => handleUpdate('excludes', data)}
          />
        );
      case 3:
        return (
          <Step4Questions
            data={allData.questions}
            onChange={data => handleUpdate('questions', data)}
          />
        );
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingBottom: insets.bottom - 20, paddingTop: insets.top },
      ]}
    >
      {/* Step Bar */}
      <Header title="Service Add" />
      <View style={styles.stepBarContainer}>
        <Animated.View
          style={[
            styles.stepBarProgress,
            {
              width: progress.interpolate({
                inputRange: [0, steps.length - 1],
                outputRange: [0, SCREEN_WIDTH - 40], // subtract padding (20 left + 20 right)
              }),
            },
          ]}
        />
        <View style={styles.stepItems}>
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <TouchableOpacity
                key={index}
                style={styles.stepItem}
                onPress={() => setCurrentStep(index)}
                disabled={index > currentStep}
              >
                <View
                  style={[
                    styles.iconWrapper,
                    isCompleted && styles.completed,
                    isActive && styles.active,
                  ]}
                >
                  <VectorIcon
                    set="feather"
                    name="x"
                    size={responsiveFontSize(3.7)}
                    color={isCompleted || isActive ? colors.white : colors.gray}
                  />
                </View>
                <Text
                  style={[styles.stepLabel, isActive && { color: '#007bff' }]}
                >
                  {step.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Form Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{steps[currentStep].label}</Text>
        {renderStep()}
      </View>

      {/* Buttons */}
      <View style={styles.footer}>
        {currentStep > 0 && (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => setCurrentStep(prev => prev - 1)}
          >
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => {
            if (currentStep < steps.length - 1) {
              setCurrentStep(prev => prev + 1);
            } else {
              handleSubmit();
            }
          }}
        >
          <Text style={styles.nextText}>
            {currentStep === steps.length - 1 ? 'Submit' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ paddingBottom: 80 }} />
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default SubService;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  stepBarContainer: { paddingHorizontal: 20, marginBottom: 20 },
  stepBarProgress: {
    height: 4,
    backgroundColor: '#007bff',
    position: 'absolute',
    top: 18,
    left: 20,
    borderRadius: 2,
  },
  stepItems: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepItem: { alignItems: 'center', flex: 1 },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    zIndex: 1,
  },
  active: { backgroundColor: '#007bff' },
  completed: { backgroundColor: '#28a745' },
  stepLabel: { fontSize: 12, color: '#666' },

  card: {
    flex: 1,
    margin: 10,
    padding: 10,
    backgroundColor: colors.white,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 20,
  },
  backBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#ccc',
    flex: 1,
    marginRight: 10,
  },
  nextBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#007bff',
    flex: 1,
    marginLeft: 10,
  },
  nextText: { textAlign: 'center', color: '#fff', fontWeight: 'bold' },
  backText: { textAlign: 'center', color: '#333', fontWeight: 'bold' },
});
