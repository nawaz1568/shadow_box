import { StyleSheet } from 'react-native';
import colors from './colors';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: colors.background 
  },
  text: { 
    color: colors.textWhite, 
    fontSize: 20 
  },
});
