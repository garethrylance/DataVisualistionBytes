import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { OrgDataRow } from '../core/types';
import { parseOrgDataCSV, serializeOrgDataToCSV } from '../core/parsers/csvParser';
import { message } from 'antd';

interface OrganizationDataContextType {
  data: OrgDataRow[];
  setDataFromCSV: (csvText: string, autoExpand?: boolean) => boolean;
  getCSV: () => string;
  errors: string[];
}

const OrganizationDataContext = createContext<OrganizationDataContextType | undefined>(undefined);

export const OrganizationDataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<OrgDataRow[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const setDataFromCSV = useCallback((csvText: string): boolean => {
    const parseResult = parseOrgDataCSV(csvText);

    if (parseResult.success && parseResult.data) {
      setData(parseResult.data);


      setErrors([]);


      return true;
    } else {
      const errorMessages = parseResult.errors || ['Unknown error parsing CSV'];
      setErrors(errorMessages);
      errorMessages.forEach(err => message.error(err));
      return false;
    }
  }, []);


  const getCSV = useCallback((): string => {
    return serializeOrgDataToCSV(data);
  }, [data]);

  return (
    <OrganizationDataContext.Provider
      value={{
        data,
        setDataFromCSV,
        getCSV,
        errors
      }}
    >
      {children}
    </OrganizationDataContext.Provider>
  );
};

export const useOrganizationData = () => {
  const context = useContext(OrganizationDataContext);
  if (context === undefined) {
    throw new Error('useOrganizationData must be used within an OrganizationDataProvider');
  }
  return context;
};
