import React, {useCallback, useState} from 'react';
import {WalletType} from "../../types/types.ts";
import Animated, {useSharedValue} from "react-native-reanimated";
import {StyleSheet} from "react-native";
import DefaultWallet from "./wallet/DefaultWallet.tsx";
import OpenedWalled from "./wallet/OpenedWalled.tsx";
import FullOpenedWallet from "./wallet/FullOpenedWallet.tsx";


type OpenState = 'default' | 'opened' | 'fullOpened';
enum OpenStateEnum {
    default = 'default',
    opened = 'opened',
    fullOpened = 'fullOpened'
}

export interface LiquidGlassWalletProps {
}

const wallets: WalletType[] = [
    {
        walletName: 'wallet 1',
        walletAddress: 'dkashdlsajdljalsdajsdaksldkad',
        currency: 'USDT',
        count: 123.321,
        chosen: true,
    },
    {
        walletName: 'wallet 2',
        walletAddress: 'dkashdlsajdljalsdajsdaksldkad',
        currency: 'US',
        count: 343.434,
        chosen: false,
    },
    {
        walletName: 'wallet 3',
        walletAddress: 'dkashdlsajdljalsdajsdaksldkad',
        currency: 'USD',
        count: 321.123,
        chosen: false,
    }
]

const LiquidGlassWallet: React.FC<LiquidGlassWalletProps> = () => {
    const [mainWallet, setMainWallet] = useState(wallets.filter((wallet) => wallet.chosen)[0]);
    const [openState, setOpenState] = useState<OpenState>(OpenStateEnum.default);
    const height = useSharedValue(40);

    const changeOpenState = useCallback((state: OpenState)=> {
        if(state === OpenStateEnum.default) {
            setOpenState(OpenStateEnum.opened);
        } else if(state === OpenStateEnum.opened) {
            setOpenState(OpenStateEnum.fullOpened);
        } else if(state === OpenStateEnum.fullOpened) {
            setOpenState(OpenStateEnum.default);
        }
    }, [])

    const getWalletComponent = () => {
        if(openState === "default") {
            return <DefaultWallet
                walletAddress={mainWallet.walletAddress}
                onPressArrow={() => changeOpenState(OpenStateEnum.default)}
                style={{height:height.value}}
            />
        } else if(openState === "opened") {
            return <OpenedWalled
                walletAddress={mainWallet.walletAddress}
                onPressArrow={() => changeOpenState(OpenStateEnum.opened)}
                count={mainWallet.count}
                currency={mainWallet.currency}
                walletName={mainWallet.walletName}
                style={{height:height.value + 70}}
            />
        } else if(openState === "fullOpened") {
            return <FullOpenedWallet
                wallets={wallets}
                onPressArrow={() => changeOpenState(OpenStateEnum.fullOpened)}
                setMainWallet={setMainWallet}
                mainWallet={mainWallet}
                style={{height:height.value}}
            />
        }
    }



    return (
        <Animated.View
            style={styles.animatedContainer}
        >
            {getWalletComponent()}
        </Animated.View>
    );
};

export default LiquidGlassWallet;

const styles = StyleSheet.create({
    animatedContainer: {
        transitionProperty: 'width',
        transitionDuration: 1000,
    },
});
