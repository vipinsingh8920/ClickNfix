import AsyncStorage from '@react-native-async-storage/async-storage';

export const AsyncGet = async (name: string, type: string) => {
  if (type == 'string') {
    const resultString = await AsyncStorage.getItem(`${name}`);
    if(resultString){
    return resultString;
    }
    return null;
  } else {
    const resultArray: any = await AsyncStorage.getItem(`${name}`);
    return JSON.parse(resultArray);
  }   
};

export const AsyncSet = async (name: string, data: any, type: string) => {
  if (type == 'string') {
    await AsyncStorage.setItem(`${name}`, data);
  } else {
    await AsyncStorage.setItem(`${name}`, JSON.stringify(data));
  }
};

export const AsyncRemove = async (name: string) => {
  AsyncStorage.removeItem(`${name}`);
};
