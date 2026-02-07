import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type Role = 'INVESTOR' | 'BUSINESS';

export interface AuthResponse {
  token: string;
  role: Role;
}

export async function login(email: string, password: string) {
  const res = await api.post<AuthResponse>('/auth/login', { email, password });
  return res.data;
}

export async function registerInvestor(payload: any) {
  const res = await api.post<AuthResponse>('/auth/register/investor', payload);
  return res.data;
}

export async function registerBusiness(payload: any) {
  const res = await api.post<AuthResponse>('/auth/register/business', payload);
  return res.data;
}

export interface BusinessView {
  id: number;
  businessName: string;
  industry: string;
  location: string;
  fundingRequired: number;
  revenueRange?: string;
  stage: 'IDEA' | 'EARLY' | 'GROWTH';
  businessDescription: string;
}

export interface InvestorView {
  id: number;
  name: string;
  preferredIndustries: string;
  preferredLocation?: string;
  investmentRangeMin: number;
  investmentRangeMax: number;
  riskAppetite: 'LOW' | 'MEDIUM' | 'HIGH';
  investmentThesis: string;
}

export async function searchBusinesses(industry?: string, location?: string) {
  const res = await api.post<BusinessView[]>('/search/businesses', { industry, location });
  return res.data;
}

export async function searchInvestors(industry?: string) {
  const res = await api.post<InvestorView[]>('/search/investors', { industry });
  return res.data;
}

