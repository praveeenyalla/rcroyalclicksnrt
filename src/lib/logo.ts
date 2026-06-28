import { useState, useEffect } from 'react';

const LOGO_KEY = 'royalclicks_logo';
const DEFAULT_LOGO = '/rc royal clicks.jpg';

export const getLogoUrl = (): string => {
  try {
    return localStorage.getItem(LOGO_KEY) || DEFAULT_LOGO;
  } catch (e) {
    return DEFAULT_LOGO;
  }
};

export const setLogoUrl = (url: string): void => {
  try {
    localStorage.setItem(LOGO_KEY, url);
    window.dispatchEvent(new Event('logo-updated'));
  } catch (e) {
    console.error('Failed to save logo to localStorage:', e);
  }
};

export const resetLogoUrl = (): void => {
  try {
    localStorage.removeItem(LOGO_KEY);
    window.dispatchEvent(new Event('logo-updated'));
  } catch (e) {
    console.error('Failed to reset logo:', e);
  }
};

export const useLogoUrl = (): string => {
  const [logoUrl, setLogoState] = useState(getLogoUrl());

  useEffect(() => {
    const handleLogoUpdate = () => {
      setLogoState(getLogoUrl());
    };
    window.addEventListener('logo-updated', handleLogoUpdate);
    return () => window.removeEventListener('logo-updated', handleLogoUpdate);
  }, []);

  return logoUrl;
};
