import React, { useMemo, useState } from 'react';
import CompaniesExplorer from './CompaniesExplorer';
import CompanyHub from './CompanyHub';
import { companyList } from './companyData';

const Companies = ({ onBack }) => {
  const [activeCompanyId, setActiveCompanyId] = useState(null);

  const activeCompany = useMemo(
    () => companyList.find((c) => c.id === activeCompanyId),
    [activeCompanyId]
  );

  return activeCompany ? (
    <CompanyHub company={activeCompany} onClose={() => setActiveCompanyId(null)} />
  ) : (
    <CompaniesExplorer onSelectCompany={setActiveCompanyId} onBack={onBack} />
  );
};

export default Companies;
