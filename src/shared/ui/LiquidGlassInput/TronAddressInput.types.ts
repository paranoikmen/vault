import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

export type TronAddressValidationError = 'too_short' | 'too_long' | 'invalid_format' | null;

export type TronAddressInputMode = 'input' | 'valid' | 'contact' | 'contact_compact';

export interface TronContact {
  name: string;
  address: string;
  avatar?: ImageSourcePropType;
}

export interface TronAddressInputProps {
  value?: string;
  contact?: TronContact;
  mode?: TronAddressInputMode;
  onChangeText?: (text: string) => void;
  onContactSelect?: (contact: TronContact) => void;
  placeholder?: string;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  showLabel?: boolean;
}

