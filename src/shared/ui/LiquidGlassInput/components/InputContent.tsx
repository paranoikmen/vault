import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { spacing } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import type { LiquidGlassInputSize } from '../types';

const sizeMap: Record<
  LiquidGlassInputSize,
  {
    verticalPadding: number;
    fontSize: number;
  }
> = {
  md: {
    verticalPadding: spacing.sm,
    fontSize: 16,
  },
  lg: {
    verticalPadding: spacing.md,
    fontSize: 18,
  },
};

interface InputContentProps {
  size: LiquidGlassInputSize;
  inputRef: React.RefObject<TextInput>;
  inputStyle?: any;
  disabled: boolean;
  placeholderTextColor?: string;
  onFocus: (event: any) => void;
  onBlur: (event: any) => void;
  editable: boolean;
  selectionColor: string;
  rest: any;
}

export const InputContent: React.FC<InputContentProps> = ({
  size,
  inputRef,
  inputStyle,
  disabled,
  placeholderTextColor,
  onFocus,
  onBlur,
  editable,
  selectionColor,
  rest,
}) => {
  const { palette } = useTheme();
  const inputPadding = sizeMap[size];

  return (
    <View style={styles.row}>
      <TextInput
        ref={inputRef}
        style={[
          styles.input,
          {
            paddingVertical: inputPadding.verticalPadding,
            fontSize: inputPadding.fontSize,
            color: disabled ? palette.disabledText : palette.textPrimary,
          },
          inputStyle,
        ]}
        placeholderTextColor={placeholderTextColor}
        onFocus={onFocus}
        onBlur={onBlur}
        editable={editable}
        selectionColor={selectionColor}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    paddingHorizontal: 0,
  },
});

