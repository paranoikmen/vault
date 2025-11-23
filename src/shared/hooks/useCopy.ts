import {useCallback, useState} from 'react';
import {Clipboard} from "react-native";

export interface UseCopyReturn {
    isCopied: boolean;
    setIsCopied: (value: boolean) => void;
    onCopy: () => void;
}

const useCopy = (value: string): UseCopyReturn => {
    const [isCopied, setIsCopied] = useState<boolean>(false);

    const onCopy = useCallback(() => {
        Clipboard.setString(value)
        setIsCopied(true)
        setTimeout(() => {
            setIsCopied(false);
        }, 5000)
    }, [value]);

    return { isCopied, setIsCopied, onCopy };
};

export default useCopy;
