import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();
const defaultAccent = '#f5c518';
const hexChannels = (hex) => [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));

const mixColor = (hex, target, amount) => (
  `#${hexChannels(hex)
    .map((channel) => Math.round(channel * (1 - amount) + target * amount)
      .toString(16)
      .padStart(2, '0'))
    .join('')}`
);

const getAccentForeground = (hex) => {
  const [red, green, blue] = hexChannels(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = (0.2126 * red) + (0.7152 * green) + (0.0722 * blue);

  return luminance > 0.179 ? '#000000' : '#ffffff';
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'light';
  });
  const [accentColor, setAccentColor] = useState(() => {
    const savedAccent = localStorage.getItem('portfolio-accent');
    return /^#[\da-f]{6}$/i.test(savedAccent || '') ? savedAccent : defaultAccent;
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', accentColor);
    root.style.setProperty('--accent-dark', mixColor(accentColor, 0, 0.12));
    root.style.setProperty('--accent-light', mixColor(accentColor, 255, 0.25));
    root.style.setProperty('--accent-rgb', hexChannels(accentColor).join(', '));
    root.style.setProperty('--accent-dark-rgb', hexChannels(mixColor(accentColor, 0, 0.32)).join(', '));
    root.style.setProperty('--accent-light-rgb', hexChannels(mixColor(accentColor, 255, 0.25)).join(', '));
    root.style.setProperty('--accent-foreground', getAccentForeground(accentColor));
    localStorage.setItem('portfolio-accent', accentColor);
  }, [accentColor]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
