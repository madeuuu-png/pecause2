import React from 'react';
import { Text, TextProps, StyleProp, TextStyle } from 'react-native';

interface CustomTextProps extends TextProps {
  variant?: 'large' | 'medium' | 'small';
  dark?: boolean;
  style?: StyleProp<TextStyle>;
}

const CustomText: React.FC<CustomTextProps> = ({ variant = 'medium', dark = true, style, children, ...props }) => {
  // Define estilos base según variant y dark
  const baseStyle = {
    fontSize: variant === 'large' ? 24 : variant === 'medium' ? 18 : 14,
    color: dark ? '#000' : '#fff',
    // más estilos base...
  };

  return (
    <Text style={[baseStyle, style]} {...props}>
      {children}
    </Text>
  );
};

export default CustomText;
