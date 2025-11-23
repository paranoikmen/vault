import { useState } from 'react';
import { LiquidGlassTronAddressInput } from '../../../../shared/ui/LiquidGlassInput';
import { SectionTitle } from './SectionTitle';

export function TronAddressInputDemo() {
  const [tronAddress, setTronAddress] = useState('');
  const [tronAddressShort, setTronAddressShort] = useState('TQn9Y2');
  const [tronAddressLong, setTronAddressLong] = useState('TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpGXKpGXKpGXKpGXKpGXKp');
  const [tronAddressInvalid, setTronAddressInvalid] = useState('0x1234567890123456789012345678901234');
  const [tronAddressValid, setTronAddressValid] = useState('TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG');

  return (
    <>
      <SectionTitle>Состояния ввода</SectionTitle>
      <LiquidGlassTronAddressInput
        value={tronAddress}
        onChangeText={setTronAddress}
        placeholder="Введите TRC-20 адрес"
      />

      <SectionTitle>Ошибки валидации</SectionTitle>
      <LiquidGlassTronAddressInput
        value={tronAddressShort}
        onChangeText={setTronAddressShort}
        placeholder="Слишком короткий адрес"
      />
      <LiquidGlassTronAddressInput
        value={tronAddressLong}
        onChangeText={setTronAddressLong}
        placeholder="Слишком длинный адрес"
      />
      <LiquidGlassTronAddressInput
        value={tronAddressInvalid}
        onChangeText={setTronAddressInvalid}
        placeholder="Неверный формат"
      />

      <SectionTitle>Валидный адрес</SectionTitle>
      <LiquidGlassTronAddressInput
        value={tronAddressValid}
        onChangeText={setTronAddressValid}
        mode="valid"
      />

      <SectionTitle>Режим контакта (полный)</SectionTitle>
      <LiquidGlassTronAddressInput
        contact={{
          name: 'John Doe',
          address: 'TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG',
        }}
        mode="contact"
      />

      <SectionTitle>Режим контакта (компактный)</SectionTitle>
      <LiquidGlassTronAddressInput
        contact={{
          name: 'Jane Smith',
          address: 'TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG',
        }}
        mode="contact_compact"
      />

      <SectionTitle>Disabled состояние</SectionTitle>
      <LiquidGlassTronAddressInput
        value="TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG"
        disabled
      />
    </>
  );
}

