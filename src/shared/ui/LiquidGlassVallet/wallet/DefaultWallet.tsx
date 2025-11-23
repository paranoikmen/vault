import React from 'react';
import {LiquidGlassView} from "@callstack/liquid-glass";
import {Image, StyleSheet, Text, TouchableOpacity, View, StyleProp, ViewStyle} from "react-native";
import useCopy from "../../../hooks/useCopy.ts";
import { useTheme } from '../../../../app/providers/theme-provider';

export interface DefaultWalletProps {
    walletAddress: string;
    onPressArrow: () => void;
    style?: StyleProp<ViewStyle>;
}

const DefaultWallet: React.FC<DefaultWalletProps> = ({walletAddress, onPressArrow, style}) => {
    const {isCopied, onCopy} = useCopy(walletAddress);
    const { palette } = useTheme();

    return <LiquidGlassView
        interactive
        tintColor={isCopied ? (palette.background === '#FFFFFF' ? 'rgba(15,15,18,0.1)' : 'rgba(245,245,247,0.1)') : undefined}
        style={[styles.mainContainer, style]}
    >
        <Text style={[styles.walletAddress, { color: palette.textPrimary }]} numberOfLines={1}>{walletAddress}</Text>
        <View style={styles.actionsContainer}>
            <TouchableOpacity onPress={() => onCopy()}>
                <Image source={require('../../../images/CopyButton.png')} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onPressArrow()}>
                <Text style={[styles.arrow, { color: palette.textPrimary }]}>&#8964;</Text>
            </TouchableOpacity>
        </View>
    </LiquidGlassView>
};

export default DefaultWallet;

const styles = StyleSheet.create({
    mainContainer: {
        borderRadius: 25,
        flexDirection: 'row',
        paddingHorizontal: 32,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    walletAddress: {
        width: 140,
    },
    actionsContainer: {
        flexDirection: 'row',
        width: 50,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    arrow: {
        fontSize: 30,
        flex: 1,
        lineHeight: 30,
    },
})
