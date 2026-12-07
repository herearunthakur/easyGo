export type ApiRawProduct = {
  id: number;
  name: string;
  description: string;
  department: string;
  photo?: string[];
  specification?: { name: string; filename: string }[];
};

export type ApiVacancy = {
  jobRole: string;
  jobDescription: string;
  noOfVacancies: number | string;
};

export type ApiValueItem = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export type ApiClientLogo = {
  id: number;
  image_name: string;
};

export type ApiHomeImage = {
  id: number;
  imageUrl: string;
};

export type ApiDirector = {
  id: number;
  image: string;
  name: string;
  designation: string;
  message: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactResponse = {
  message?: string;
  email_sent?: boolean;
  confirmation_sent?: boolean;
};

export type WarrantySearchResult = {
  fullName?: string;
  product?: string;
  productNumber?: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  invoice?: string;
};

export type VisitorsResponse = {
  count: number;
};