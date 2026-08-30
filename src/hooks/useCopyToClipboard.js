import { useState } from "react";

export const useCopyToClipboard = () => {
    const [copied, setCopied] = useState(false);

    const copy = async (text) => {
        try {
            navigator.clipboard.writeText(text);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1500);
        } catch (error) {
            console.error("Failed to copy:", error);
        }
    };

    return { copied, copy };
};
