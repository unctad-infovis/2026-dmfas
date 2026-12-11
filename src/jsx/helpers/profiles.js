import profiles from '../../data/profiles.json' with { type: 'json' };

/** Profile keys (for example "zm") in display order. */
const profileKeys = profiles.map(profile => profile.key);
/** Numeric country code → profile key, for countries with a detailed profile. */
export const profileKeyByCode = Object.fromEntries(profiles.map(({ code, key }) => [code, key]));
export const validProfile = key => profileKeys.includes(key);
