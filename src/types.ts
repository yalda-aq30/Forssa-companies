export type Lang = 'fi' | 'en';

export interface CompanyDetails {
  activityField: string;
  address: string;
  phoneEmail: string;
  website: string;
  establishmentYear: string;
  annualRevenue: string;
  employees: string;
  keyPerson: string;
}

export interface Company {
  id: string;
  name: string;
  categoryId: string;
  details: CompanyDetails;
}

export interface Category {
  id: string;
  nameFi: string;
  nameEn: string;
  icon: string;
  accent: string;
}
