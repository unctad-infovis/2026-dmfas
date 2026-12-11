import { createContext, useContext } from 'react';

export const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export const MapContext = createContext(null);
export const useMap = () => useContext(MapContext);
