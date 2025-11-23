import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../../config/theme';
import type {
  LiquidGlassInputAccessoryProps,
  LiquidGlassInputSize,
} from '../types';
import { InputContent } from './InputContent';

interface InputWithAccessoriesProps {
  size: LiquidGlassInputSize;
  inputRef: React.RefObject<any>;
  inputStyle?: any;
  disabled: boolean;
  placeholderTextColor?: string;
  onFocus: (event: any) => void;
  onBlur: (event: any) => void;
  editable: boolean;
  selectionColor: string;
  LeftAccessory?: React.ComponentType<LiquidGlassInputAccessoryProps>;
  RightAccessory?: React.ComponentType<LiquidGlassInputAccessoryProps>;
  isFocused: boolean;
  status: 'default' | 'error' | 'success';
  rest: any;
}

export const InputWithAccessories: React.FC<InputWithAccessoriesProps> = ({
  size,
  inputRef,
  inputStyle,
  disabled,
  placeholderTextColor,
  onFocus,
  onBlur,
  editable,
  selectionColor,
  LeftAccessory,
  RightAccessory,
  isFocused,
  status,
  rest,
}) => {
  const accessoryProps: LiquidGlassInputAccessoryProps = {
    isFocused,
    status,
    disabled: Boolean(disabled),
  };

  return (
    <View style={styles.row}>
      {LeftAccessory ? (
        <View style={styles.accessorySlot}>
          <LeftAccessory {...accessoryProps} />
        </View>
      ) : null}
      <InputContent
        size={size}
        inputRef={inputRef}
        inputStyle={inputStyle}
        disabled={disabled}
        placeholderTextColor={placeholderTextColor}
        onFocus={onFocus}
        onBlur={onBlur}
        editable={editable}
        selectionColor={selectionColor}
        rest={rest}
      />
      {RightAccessory ? (
        <View style={styles.accessorySlot}>
          <RightAccessory {...accessoryProps} />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  accessorySlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

