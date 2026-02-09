import { useEffect, useState } from "react";

export function useCurrencyInfo(currency) {
    const [data, setData] = useState(null);

    useEffect(() => {
        if (!currency) return;
        let mounted = true;

        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
            .then((resp) => resp.json())
            .then((resp) => {
                if (!mounted) return;
                setData(resp.rates ?? resp);
            })
            .catch(() => {
                if (mounted) setData(null);
            });

        return () => {
            mounted = false;
        };
    }, [currency]);

    return data;
}