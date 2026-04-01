import { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/mockData';

const PortfolioContext = createContext();

export const usePortfolio = () => useContext(PortfolioContext);

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('portfolioData_v12');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialData;
      }
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem('portfolioData_v12', JSON.stringify(data));
  }, [data]);

  const updateData = (section, newData) => {
    setData(prev => ({ ...prev, [section]: newData }));
  };

  return (
    <PortfolioContext.Provider value={{ data, updateData }}>
      {children}
    </PortfolioContext.Provider>
  );
};
