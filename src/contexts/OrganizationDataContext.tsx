import { createContext, useContext, useState, ReactNode } from 'react';

interface OrganizationDataContextType {
  csvData: string;
  setCsvData: (csvText: string) => void;
}

const OrganizationDataContext = createContext<OrganizationDataContextType | undefined>(undefined);

// Default CSV data
export const defaultCSV = `Location,Team,RoleLabel,Status
Oxford,,HoPE,hired
Oxford,,PSE,hired
Oxford,Pantheon,1 SEM,hired
Oxford,Pantheon,2 SE,hired
Oxford,Pantheon,1 JSE,hired
Oxford,EOS Application,1 SEM,hired
Oxford,EOS Application,0 SSE,hired
Oxford,EOS Application,3 SE,hired
Oxford,EOS Application,1 JSE,hired
Oxford,Flex Explorer,1 SSE,hired
Oxford,Flex Explorer,3 SE,hired
Oxford,Flex Explorer,0 JSE,hired
Oxford,Chronos,1 SSE,hired
Oxford,Chronos,4 SE,hired
Oxford,Chronos,4 JSE,hired
Oxford,Chronos,2 JSE,incremental
Oxford,Origin,1 SSE,hired
Oxford,Origin,3 SE,hired
Oxford,Origin,1 SE,backfill
Oxford,Origin,2 JSE,hired
Gurugram,Pantheon,1 SSE,incremental
Gurugram,Pantheon,1 SE,incremental
Gurugram,Pantheon,1 SE,incremental
Gurugram,EOS Application,Front End,hired
Gurugram,EOS Application,2 SE,proposed
Gurugram,EOS Application,1 JSE,proposed
Gurugram,Flex Explorer,1 SSE,hired
Gurugram,Flex Explorer,3 SE,hired
Gurugram,Flex Explorer,0 JSE,hired
Gurugram,,Site Lead,hired
Gurugram,Origin,1 SSE,incremental
Gurugram,Origin,1 SE,incremental`;

export const OrganizationDataProvider = ({ children }: { children: ReactNode }) => {
  const [csvData, setCsvData] = useState<string>(defaultCSV);

  return (
    <OrganizationDataContext.Provider
      value={{
        csvData,
        setCsvData,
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
