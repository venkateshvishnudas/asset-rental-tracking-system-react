import { RentalRecord } from '../types/rental';

const LOCAL_STORAGE_KEY = 'assetRentalRecords';

export const getRecords = (): RentalRecord[] => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveRecords = (records: RentalRecord[]): void => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
};
