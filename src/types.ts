
export const Tiers = ['VIP', 'PREMIUM', 'BASIC'] as const;
export type Tier = typeof Tiers[number];

export type AppAction = 
|{status:"TIER_UPGRADE";newTier:Tier;} 
|{status:"USER_RESET";}