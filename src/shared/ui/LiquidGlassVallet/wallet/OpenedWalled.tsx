import React from 'react';
import {LiquidGlassView} from "@callstack/liquid-glass";
import {Image, StyleSheet, Text, TouchableOpacity, View, StyleProp, ViewStyle} from "react-native";
import useCopy from "../../../hooks/useCopy.ts";
import { useTheme } from '../../../../app/providers/theme-provider';

export interface OpenedWalledProps {
    walletAddress: string;
    walletName: string;
    count: number;
    currency: string;
    onPressArrow: () => void;
    style?: StyleProp<ViewStyle>;
}

const OpenedWalled: React.FC<OpenedWalledProps> = ({walletAddress, walletName, count, currency, onPressArrow, style}) => {
    const {isCopied, onCopy} = useCopy(walletAddress);
    const { palette } = useTheme();

    return <LiquidGlassView
        style={[styles.container, style]}
    >
        <View style={styles.headerRow}>
            <View style={styles.walletInfo}>
                <Image source={require('../../../images/Wallet.png')} />
                <Text style={[styles.walletName, { color: palette.textPrimary }]}>{walletName}</Text>
            </View>
            <View style={styles.amountRow}>
                <Text style={[styles.amount, { color: palette.textPrimary }]}>{count}</Text>
                <Text style={{ color: palette.textSecondary }}>{currency}</Text>
                <TouchableOpacity onPress={() => onPressArrow()}>
                    <Text style={[styles.arrow, { color: palette.textPrimary }]}>&#8964;</Text>
                </TouchableOpacity>
            </View>
        </View>
        <LiquidGlassView
            interactive
            tintColor={isCopied ? (palette.background === '#FFFFFF' ? 'rgba(15,15,18,0.1)' : 'rgba(245,245,247,0.1)') : undefined}
            style={[styles.mainContainer, styles.addressContainer]}
        >
            <Text style={[styles.walletAddress, { color: palette.textPrimary }]} numberOfLines={1}>{walletAddress}</Text>
            <TouchableOpacity onPress={() => onCopy()}>
                <Image source={require('../../../images/CopyButton.png')} />
            </TouchableOpacity>
        </LiquidGlassView>
    </LiquidGlassView>
};

export default OpenedWalled;

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderRadius: 25,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    walletInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    walletName: {
        fontWeight: 'bold',
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 120,
        justifyContent: 'space-between',
    },
    amount: {
        fontWeight: 'bold',
    },
    arrow: {
        fontSize: 30,
        flex: 1,
        lineHeight: 30,
    },
    mainContainer: {
        borderRadius: 25,
        flexDirection: 'row',
        paddingHorizontal: 32,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    addressContainer: {
        height: 40,
        marginTop: 10,
    },
    walletAddress: {
        width: 140,
    },
})
