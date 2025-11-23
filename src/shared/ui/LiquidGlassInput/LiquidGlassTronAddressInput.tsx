import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { TextInput } from 'react-native';
import { validateTronAddress } from './tronAddressValidation';
import type {
  TronAddressInputMode,
  TronAddressInputProps,
} from './TronAddressInput.types';
import {
  ContactView,
  ContactCompactView,
  ValidAddressView,
  InputView,
} from './components';

export interface LiquidGlassTronAddressInputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
}

export const LiquidGlassTronAddressInput = forwardRef<
  LiquidGlassTronAddressInputRef,
  TronAddressInputProps
>(
  (
    {
      value = '',
      contact,
      mode,
      onChangeText,
      placeholder = 'Enter TRC-20 address',
      disabled = false,
      containerStyle,
      showLabel = true,
    },
    forwardedRef,
  ) => {
    const internalRef = useRef<TextInput>(null);
    const [internalValue, setInternalValue] = useState(value);
    const [isFocused, setIsFocused] = useState(false);

    const resolvedMode: TronAddressInputMode =
      mode ||
      (contact
        ? 'contact_compact'
        : internalValue && validateTronAddress(internalValue).isValid
          ? 'valid'
          : 'input');

    const validation = validateTronAddress(internalValue);

    useImperativeHandle(forwardedRef, () => ({
      focus: () => internalRef.current?.focus(),
      blur: () => internalRef.current?.blur(),
      clear: () => {
        setInternalValue('');
        onChangeText?.('');
      },
    }));

    useEffect(() => {
      setInternalValue(value);
    }, [value]);

    const handleChangeText = useCallback(
      (text: string) => {
        setInternalValue(text);
        onChangeText?.(text);
      },
      [onChangeText],
    );

    const handleFocus = useCallback(() => {
      setIsFocused(true);
    }, []);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
    }, []);

    const focusInput = () => {
      if (disabled) return;
      internalRef.current?.focus();
    };

    if (resolvedMode === 'contact' && contact) {
      return (
        <ContactView
          contact={contact}
          isFocused={isFocused}
          disabled={disabled}
          containerStyle={containerStyle}
          onFocusInput={focusInput}
          validation={validation}
          internalValue={internalValue}
          placeholder={placeholder}
        />
      );
    }

    if (resolvedMode === 'contact_compact' && contact) {
      return (
        <ContactCompactView
          contact={contact}
          isFocused={isFocused}
          disabled={disabled}
          containerStyle={containerStyle}
          onFocusInput={focusInput}
          validation={validation}
          internalValue={internalValue}
          placeholder={placeholder}
        />
      );
    }

    if (resolvedMode === 'valid') {
      return (
        <ValidAddressView
          value={internalValue}
          isFocused={isFocused}
          disabled={disabled}
          showLabel={showLabel}
          containerStyle={containerStyle}
          onFocusInput={focusInput}
          validation={validation}
          internalValue={internalValue}
          placeholder={placeholder}
        />
      );
    }

    return (
      <InputView
        value={internalValue}
        isFocused={isFocused}
        disabled={disabled}
        placeholder={placeholder}
        containerStyle={containerStyle}
        inputRef={internalRef}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onFocusInput={focusInput}
        validation={validation}
        internalValue={internalValue}
      />
    );
  },
);

LiquidGlassTronAddressInput.displayName = 'LiquidGlassTronAddressInput';

