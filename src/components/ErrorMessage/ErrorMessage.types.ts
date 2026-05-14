import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface ErrorMessageProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  messageStyle?: StyleProp<TextStyle>;
}
