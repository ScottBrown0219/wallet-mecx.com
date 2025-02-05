import usdtLogo from "./usdt-logo.svg";
import btcLogo from "./btc-logo.svg"

export const mockAssets = [
    {
        id: 1,
        name: "USDT",
        logo: usdtLogo,
        total: 0,
        totalUsd: "0.00",
        availableBalance: 0,
        availableBalanceUsd: "0.00",
        frozenBalance: 0,
        frozenBalanceUsd: "0.00",
        usdtValuation: 0,
        category: "Main"
    },
    {
        id: 2,
        name: "BTC",
        logo: btcLogo,
        total: 0,
        totalUsd: "0.00",
        availableBalance: 0,
        availableBalanceUsd: "0.00",
        frozenBalance: 0,
        frozenBalanceUsd: "0.00",
        usdtValuation: 0,
        category: "Main"
    },
        {
        id: 3,
        name: "ETH",
        logo: btcLogo,
        total: 10,
        totalUsd: "100",
        availableBalance: 8,
        availableBalanceUsd: "80",
        frozenBalance: 2,
        frozenBalanceUsd: "20",
        usdtValuation: 10000,
        category: "Innovation"
    },

        {
        id: 4,
        name: "Doge",
            logo: btcLogo,
        total: 100,
        totalUsd: "10",
        availableBalance: 100,
        availableBalanceUsd: "10",
        frozenBalance: 0,
        frozenBalanceUsd: "0.00",
            usdtValuation: 0,
        category: "Assessment"
    },
]