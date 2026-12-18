import { ChangeEvent, useEffect, useState } from 'react';
import {
  loadMinWatchedPercentage,
  updateMinWatchedPercentage,
} from '../../browser-api';

export const useMinWatchedPercentage = () => {
  const [minWatchedPercentage, setMinWatchedPercentage] = useState(0);

  useEffect(() => {
    async function loadPercentage() {
      setMinWatchedPercentage((await loadMinWatchedPercentage()) || 0);
    }
    void loadPercentage();
  }, []);

  const handleMinWatchedPercentageChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const percentage = event.target.valueAsNumber;
    void updateMinWatchedPercentage(percentage);
    setMinWatchedPercentage(percentage);
  };

  return { minWatchedPercentage, handleMinWatchedPercentageChange };
};
