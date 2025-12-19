// import {StyleSheet } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { AsyncGet } from '../utils/AsyncGetSet';
// import Loader from '../components/Loader';
// // import { useAppDispatch } from '../redux/hooks';
// // import { addToken } from '../redux/action';

// const CheckCredentailsScreen = ({navigation}:any) => {
//   //const dispatch = useAppDispatch()
//   const [loading, setLoading] = useState(false);
//   useEffect(()=>{
//     setLoading(true);
//     (async()=>{
//     // await dispatch(addToken());

//        const userString = await AsyncGet('userDetail','array');
//        if(userString){
//         setLoading(false);
//          navigation.reset({
//            index:0,
//            routes:[{name:'MainNavigator'}],
//          });
//        }else{
//         setLoading(false);
//          navigation.reset({
//            index:0,
//            routes:[{name:'AuthNavigator'}],
//          });
//        }
//     })();
//   },[]);

//   return <Loader visible={loading} />
// }

// export default CheckCredentailsScreen

// const styles = StyleSheet.create({})


import {StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { AsyncGet } from '../utils/AsyncGetSet';
import Loader from '../components/Loader';
import { clearPendingNotificationRoute, getPendingNotificationRoute } from '../utils/NotificationLock';
// import { useAppDispatch } from '../redux/hooks';
// import { addToken } from '../redux/action';

const CheckCredentailsScreen = ({navigation}:any) => {
  //const dispatch = useAppDispatch()
  const [loading, setLoading] = useState(false);
 
useEffect(() => {
  (async () => {
    const userString = await AsyncGet('userDetail','array');

    if (userString) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainNavigator' }],
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'AuthNavigator' }],
      });
    }

    // 🔥 navigate to notification screen after main navigator is ready
    setTimeout(() => {
      const pendingRoute = getPendingNotificationRoute();
      if (pendingRoute) {
        navigation.navigate(pendingRoute.name, pendingRoute.params);
        clearPendingNotificationRoute();
      }
    }, 500); // small delay ensures navigator tree is ready
  })();
}, []);

  return <Loader visible={loading} />
}

export default CheckCredentailsScreen

const styles = StyleSheet.create({})