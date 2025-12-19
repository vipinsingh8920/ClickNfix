// VectorIcon.tsx
import React from 'react';
import { ViewStyle } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialDesignIcons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';


type IconSet = 'feather' | 'material' | 'ionicon'|'MaterialDesignIcons'|'FontAwesome'|'SimpleLineIcons'|'AntDesign'|'FontAwesome5';

interface VectorIconProps {
  name: string;
  size?: number;
  color?: string;
  set?: IconSet;
  style?: ViewStyle;
  /** Optional: if you want a “difference” style like filled vs outline */
  variant?: 'default' | 'outline' | 'filled';
}

const VectorIcon: React.FC<VectorIconProps> = ({
  name,
  size = 24,
  color = '#000',
  set = 'feather',
  style,
  variant = 'default',
}) => {
  // You can expand mapping logic if variant affects name (e.g., "heart" vs "heart-outline")
  let IconComponent: React.ComponentType<any>;
  switch (set) {
    case 'material':
      IconComponent = MaterialIcons;
      break;
    case 'MaterialDesignIcons':
      IconComponent = MaterialDesignIcons;
      break;
    case 'ionicon':
      IconComponent = Ionicons;
      break;
    case 'FontAwesome':
        IconComponent = FontAwesome;
        break;  
    case 'SimpleLineIcons':
        IconComponent = SimpleLineIcons;
        break;  
    case 'AntDesign':
        IconComponent = AntDesign;
        break; 
    case 'FontAwesome5':
          IconComponent = FontAwesome5;
          break;               
    case 'feather':
    default:
      IconComponent = Feather;
      break;
  }
  
  // Example of adjusting name for variant for Ionicons (as illustration)
  let resolvedName = name;
  if (set === 'ionicon') {
    if (variant === 'outline' && !name.endsWith('-outline')) {
      resolvedName = `${name}-outline`;
    } else if (variant === 'filled' && name.endsWith('-outline')) {
      resolvedName = name.replace(/-outline$/, '');
    }
  }

  return (
    <IconComponent
      name={resolvedName}
      size={size}
      color={color}
      style={style}
    />
  );
};

export default VectorIcon;
