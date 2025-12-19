import { StyleSheet } from 'react-native';
import colors from './colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  body: {
    flex: 1,
    paddingHorizontal:20,
    backgroundColor: colors.white,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 40,
    textAlign: 'center',
  },
  forgotButton: {
    alignItems: 'flex-end',
    marginBottom: 30,
  },
  forgotText: {
    color: colors.primary,
    fontSize: responsiveFontSize(2.5),
    fontWeight:'400'
  },
  loginButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  loginText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  captureLocationButton: {
  backgroundColor: colors.white,
  borderWidth: 2,
  borderColor: colors.primary,
  borderRadius: 12,
  padding: 14,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 10,
},

captureLocationText: {
  color: colors.primary,
  fontSize: 16,
  fontWeight: '600',
  marginLeft: 8,
},
bottomText: {
  textAlign: 'center',
  marginTop: 25,
  fontSize: responsiveFontSize(2.5),
  color: colors.secondary,
},
logo: {
  width: '70%',
  height:110,
  padding:20,
},
logoBody:{
 width:'100%',
 alignItems:'center' 
},
registerContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginTop: 20,
},

noAccountText: {
  color: colors.textDark,
  fontSize: responsiveFontSize(2.2),
},

registerText: {
  color: colors.primary,
  fontWeight: 'bold',
  fontSize: responsiveFontSize(2.2),
},
});
