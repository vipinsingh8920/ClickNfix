// // ImageBubble.js
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   Platform,
//   PermissionsAndroid,
// } from 'react-native';
// import RNFS from 'react-native-fs';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { BlurView } from '@react-native-community/blur';
// import COLORS from './component/Colors';
// import ImageViewing from 'react-native-image-viewing';

// const ImageBubble = ({ imageUrl, fileName = 'chat_image.jpg', sender = false }:any) => {
//   const [isDownloading, setIsDownloading] = useState(false);
//   const [downloadedUri, setDownloadedUri] = useState(null);
//   const [visible, setVisible] = useState(false);

//   const requestPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         if (Platform.Version < 33) { // Android 13+ doesn’t need WRITE_EXTERNAL_STORAGE
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
//             {
//               title: 'Storage Permission',
//               message: 'App needs access to your storage to save images.',
//               buttonNeutral: 'Ask Me Later',
//               buttonNegative: 'Cancel',
//               buttonPositive: 'OK',
//             },
//           );
//           return granted === PermissionsAndroid.RESULTS.GRANTED;
//         } else {
//           // Android 13 (API 33) and above: only request "Photos & Videos" access
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
//             {
//               title: 'Photos Permission',
//               message: 'App needs access to your photos to save images.',
//               buttonPositive: 'OK',
//             },
//           );
//           return granted === PermissionsAndroid.RESULTS.GRANTED;
//         }
//       } catch (err) {
//         console.warn(err);
//         return false;
//       }
//     }
//     return true;
//   };

//   const downloadImage = async () => {
//     const hasPermission = await requestPermission();
//     if (!hasPermission) {
//       Alert.alert('Permission Denied');
//       return;
//     }

//     setIsDownloading(true);

//     const folder = `${RNFS.DocumentDirectoryPath}/Clicknfix`;
//     const path = `${folder}/${fileName}`;

//     try {
//       const folderExists = await RNFS.exists(folder);
//       if (!folderExists) await RNFS.mkdir(folder);

//       const result = await RNFS.downloadFile({
//         fromUrl: imageUrl,
//         toFile: path,
//       }).promise;

//       if (result.statusCode === 200) {
//         setDownloadedUri(`file://${path}`);
//       } else {
//         Alert.alert('Download failed');
//       }
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Download error');
//     }

//     setIsDownloading(false);
//   };

//   const bubbleStyles = sender ? styles.senderBubble : styles.receiverBubble;

//   return (
//     <View style={[styles.bubbleContainer, bubbleStyles]}>
//       {downloadedUri ? (<>
//         <TouchableOpacity  onPress={() => {
//           setVisible(true);
//         }}>
//         <Image source={{ uri: downloadedUri }} style={styles.downloadContainer} />
//         </TouchableOpacity>
//         <ImageViewing
//         images={[{ uri: downloadedUri }]}
//         imageIndex={0}
//         visible={visible}
//         onRequestClose={() => setVisible(false)}
//         swipeToCloseEnabled={true}
//         doubleTapToZoomEnabled={true}
//       />
//       </>

//       ) : isDownloading ? (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="small" color="#555" />
//           <Text style={styles.loadingText}>Downloading...</Text>
//         </View>
//       ) : (
//         <TouchableOpacity onPress={downloadImage} disabled={isDownloading}>
//         <View style={styles.downloadContainer}>
//           <Image
//             source={{ uri: imageUrl }}
//             style={styles.downloadContainer}
//             blurRadius={Platform.OS === 'android' ? 8 : 0} // Android fallback
//           />
//           {Platform.OS === 'ios' && (
//             <BlurView
//               style={StyleSheet.absoluteFill}
//               blurType="light"
//               blurAmount={10}
//               reducedTransparencyFallbackColor="white"
//             />
//           )}
//           <View style={styles.downloadOverlay}>
//             {isDownloading ? (
//               <ActivityIndicator size="small" color="#fff" />
//             ) : (
//               <>
//                 <Icon name="cloud-download" size={28} color="#fff" />
//                 <Text style={styles.downloadText}>Tap to download</Text>
//               </>
//             )}
//           </View>
//         </View>
//       </TouchableOpacity>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//     bubbleContainer: {
//         maxWidth: '100%',
//         padding: 10,
//         borderRadius: 16,
//         borderBottomLeftRadius: 0,
//       },
//   senderBubble: {
//     backgroundColor: '#dcf8c6',
//     alignSelf: 'flex-end',
//   },
//   receiverBubble: {
//     alignSelf: 'flex-start',
//   },

//   downloadContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     height: 150,
//     width: 200,
//     borderRadius: 10,
//   },
//   downloadText: {
//     marginTop: 8,
//     color: COLORS.white,
//     fontSize: 12,
//   },
//   loadingContainer: {
//     height: 150,
//     width: 200,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     marginTop: 6,
//     fontSize: 12,
//     color: COLORS.white,
//   },
//   downloadOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.25)',
//   },
// });

// export default ImageBubble;

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   Platform,
//   PermissionsAndroid,
// } from 'react-native';
// import RNFS from 'react-native-fs';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { BlurView } from '@react-native-community/blur';
// import COLORS from './component/Colors';
// import ImageViewing from 'react-native-image-viewing';
// import md5 from 'md5';

// const ImageBubble = ({ imageUrl, fileName = 'chat_image.jpg', sender = false }: any) => {
//   const [isDownloading, setIsDownloading] = useState(false);
//   const [downloadedUri, setDownloadedUri] = useState<string | null>(null);
//   const [visible, setVisible] = useState(false);
//   const [existsornot,setExistsornot]=useState(false)

//   const hashedFileName = `${md5(imageUrl)}.jpg`;
//   const folder = `${RNFS.DocumentDirectoryPath}/Clicknfix`;
//   const path = `${folder}/${hashedFileName}`;

//   useEffect(() => {
//     const checkFile = async () => {
//       try {
//         const exists = await RNFS.exists(path);
//         if (exists) {
//           setExistsornot(true)
//           setDownloadedUri(`file://${path}`);
//         }
//       } catch (err) {
//         setExistsornot(false)
//         console.warn('File check failed:', err);
//       }
//     };
//     checkFile();
//   }, [path]);

//   const requestPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         if (Platform.Version < 33) {
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
//             {
//               title: 'Storage Permission',
//               message: 'App needs access to save images.',
//               buttonPositive: 'OK',
//             },
//           );
//           return granted === PermissionsAndroid.RESULTS.GRANTED;
//         } else {
//           const granted = await PermissionsAndroid.request(
//             PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
//             {
//               title: 'Photos Permission',
//               message: 'App needs access to your photos to save images.',
//               buttonPositive: 'OK',
//             },
//           );
//           return granted === PermissionsAndroid.RESULTS.GRANTED;
//         }
//       } catch (err) {
//         console.warn(err);
//         return false;
//       }
//     }
//     return true;
//   };

//   const downloadImage = async () => {
//     const hasPermission = await requestPermission();
//     if (!hasPermission) {
//       Alert.alert('Permission Denied');
//       return;
//     }

//     setIsDownloading(true);

//     try {
//       const folderExists = await RNFS.exists(folder);
//       if (!folderExists) await RNFS.mkdir(folder);

//       const result = await RNFS.downloadFile({
//         fromUrl: imageUrl,
//         toFile: path,
//       }).promise;

//       if (result.statusCode === 200) {
//         setDownloadedUri(`file://${path}`);
//       } else {
//         Alert.alert('Download failed');
//       }
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Download error');
//     }

//     setIsDownloading(false);
//   };

//   const bubbleStyles = sender ? styles.senderBubble : styles.receiverBubble;

//   return (
//     <View style={[styles.bubbleContainer, bubbleStyles]}>
//       {downloadedUri ? (
//         <>
//           <TouchableOpacity onPress={() => setVisible(true)}>
//             <Image source={{ uri: downloadedUri }} style={styles.imagePreview} />
//           </TouchableOpacity>

//           <ImageViewing
//             images={[{ uri: downloadedUri }]}
//             imageIndex={0}
//             visible={visible}
//             onRequestClose={() => setVisible(false)}
//             swipeToCloseEnabled
//             doubleTapToZoomEnabled
//           />

//           <View style={styles.savedIcon}>
//             <Icon name="check-circle" size={20} color={COLORS.white} />
//           </View>
//         </>
//       ) : isDownloading ? (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="small" color={COLORS.white} />
//           <Text style={styles.loadingText}>Downloading...</Text>
//         </View>
//       ) : (
//         <TouchableOpacity onPress={downloadImage}>
//           <View style={styles.downloadContainer}>
//             <Image
//               source={{ uri: imageUrl }}
//               style={styles.imagePreview}
//               blurRadius={Platform.OS === 'android' ? 8 : 0}
//             />
//             {Platform.OS === 'ios' && (
//               <BlurView
//                 style={StyleSheet.absoluteFill}
//                 blurType="light"
//                 blurAmount={10}
//                 reducedTransparencyFallbackColor="white"
//               />
//             )}
//             <View style={styles.downloadOverlay}>
//               <Icon name="cloud-download" size={28} color="#fff" />
//               <Text style={styles.downloadText}>Tap to download</Text>
//             </View>
//           </View>
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   bubbleContainer: {
//     maxWidth: '100%',
//     padding: 10,
//     borderRadius: 16,
//     borderBottomLeftRadius: 0,
//   },
//   senderBubble: {
//     backgroundColor: '#dcf8c6',
//     alignSelf: 'flex-end',
//   },
//   receiverBubble: {
//     alignSelf: 'flex-start',
//   },
//   imagePreview: {
//     height: 150,
//     width: 200,
//     borderRadius: 10,
//   },
//   downloadContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     height: 150,
//     width: 200,
//     borderRadius: 10,
//   },
//   downloadText: {
//     marginTop: 8,
//     color: COLORS.white,
//     fontSize: 12,
//   },
//   loadingContainer: {
//     height: 150,
//     width: 200,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     marginTop: 6,
//     fontSize: 12,
//     color: COLORS.white,
//   },
//   downloadOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.35)',
//     borderRadius: 10,
//   },
//   savedIcon: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//   },
// });

// export default ImageBubble;

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import RNFS from 'react-native-fs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { BlurView } from '@react-native-community/blur';
import COLORS from './component/Colors';
import ImageViewing from 'react-native-image-viewing';
import md5 from 'md5';

const ImageBubble = ({
  imageUrl,
  fileName = 'chat_image.jpg',
  sender = false,
}: any) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadedUri, setDownloadedUri] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const hashedFileName = `${md5(imageUrl)}.jpg`;
  const folder = `${RNFS.DocumentDirectoryPath}/Clicknfix`;
  const path = `${folder}/${hashedFileName}`;

  useEffect(() => {
    const checkFile = async () => {
      try {
        const exists = await RNFS.exists(path);
        if (exists) {
          setDownloadedUri(`file://${path}`);
          setIsDownloaded(true);
        }
      } catch (err) {
        console.warn('File check failed:', err);
      }
    };
    checkFile();
  }, [path]);

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        if (Platform.Version < 33) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
              title: 'Storage Permission',
              message: 'App needs access to save images.',
              buttonPositive: 'OK',
            },
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        } else {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
            {
              title: 'Photos Permission',
              message: 'App needs access to your photos to save images.',
              buttonPositive: 'OK',
            },
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const downloadImage = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied');
      return;
    }

    setIsDownloading(true);

    try {
      const folderExists = await RNFS.exists(folder);
      if (!folderExists) await RNFS.mkdir(folder);

      const result = await RNFS.downloadFile({
        fromUrl: imageUrl,
        toFile: path,
      }).promise;

      if (result.statusCode === 200) {
        setDownloadedUri(`file://${path}`);
        setIsDownloaded(true);
      } else {
        Alert.alert('Download failed');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Download error');
    }

    setIsDownloading(false);
  };

  const bubbleStyles = sender ? styles.senderBubble : styles.receiverBubble;

  return (
    <View style={[styles.bubbleContainer, bubbleStyles]}>
      {isDownloaded && downloadedUri ? (
        <>
          {/* Show full image after download */}
          <TouchableOpacity onPress={() => setVisible(true)}>
            <Image
              source={{ uri: downloadedUri }}
              style={styles.imagePreview}
            />
          </TouchableOpacity>

          <ImageViewing
            images={[{ uri: downloadedUri }]}
            imageIndex={0}
            visible={visible}
            onRequestClose={() => setVisible(false)}
            swipeToCloseEnabled
            doubleTapToZoomEnabled
          />

          <View style={styles.savedIcon}>
            <Icon name="check-circle" size={20} color={COLORS.white} />
          </View>
        </>
      ) : isDownloading ? (
        /*  Show downloading progress */
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={COLORS.white} />
          <Text style={styles.loadingText}>Downloading...</Text>
        </View>
      ) : (
        /*  Show placeholder before download */
        <TouchableOpacity onPress={downloadImage}>
          <View style={styles.downloadContainer}>
            <Image
              source={{ uri: 'https://picsum.photos/400/300' }}
              style={styles.imagePreview}
            />
            {Platform.OS === 'ios' && (
              <BlurView
                style={StyleSheet.absoluteFill}
                blurType="light"
                blurAmount={10}
                reducedTransparencyFallbackColor="white"
              />
            )}
            <View style={styles.downloadOverlay}>
              <Icon name="cloud-download" size={28} color="#fff" />
              <Text style={styles.downloadText}>Tap to download</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bubbleContainer: {
    maxWidth: '100%',
    padding: 10,
    borderRadius: 16,
    borderBottomLeftRadius: 0,
  },
  senderBubble: {
    backgroundColor: '#dcf8c6',
    alignSelf: 'flex-end',
  },
  receiverBubble: {
    alignSelf: 'flex-start',
  },
  imagePreview: {
    height: 150,
    width: 200,
    borderRadius: 10,
  },
  downloadContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 150,
    width: 200,
    borderRadius: 10,
  },
  downloadText: {
    marginTop: 8,
    color: COLORS.white,
    fontSize: 12,
  },
  loadingContainer: {
    height: 150,
    width: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 6,
    fontSize: 12,
    color: COLORS.white,
  },
  downloadOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 10,
  },
  savedIcon: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
});

export default ImageBubble;
