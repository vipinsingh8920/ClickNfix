import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window');

const COLORS = {
  grey: '#9b9b9b',
  lightGray:'#EDEDED',
  primary: '#00AEEF',
  primaryDark: '#2759ff',
  primaryLite: '#637aff99',
  black: '#000',
  white: 'white',
  accent: '#112233',
  green: '#1ed760',
  green2: '#039a83',
  light: '#EEEEEE',
  dark: '#333',
  red: '#ff2f68',
  lightRed: '#ff4f7e',
  darkRed: '#d9365e',
  purple: '#8f06e4',
  blue: '#22527C',
  yellow: '#f8c907',
  pink: '#ff4c98',
  gold: 'gold',
  line: '#282C35',
  gray: 'gray',
  darkGray: '#999999',
  danger:"#DC3545",
  darkOverlayColor: 'rgba(0, 0, 0, 0.4)',
  darkOverlayColor2: 'rgba(0, 0, 0, 0.8)',
  lightOverlayColor: 'rgba(255, 255, 255, 0.6)',
  primaryAlpha: 'rgba(99, 122, 255, 0.15)',
  redAlpha: 'rgba(255, 84, 84, 0.15)',
  greenAlpha: 'rgba(96, 197, 168, 0.15)',
  purpleAlpha: 'rgba(146, 6, 228, 0.15)',
  transprant:'rgba(0,0,0,0.25)',
  gradientColor:["#43F210","#00CC00"],
  background: "#FFFFFF",
  homeGradient:["#00CC00","#E5C381"],

};
export const SIZES = {
  base: 10,
  width,
  height
}
export default COLORS;