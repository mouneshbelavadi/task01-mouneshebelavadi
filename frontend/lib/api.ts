import axios from 'axios';
import { ProposalRequest, ProposalResponse, SecurityResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const classifyInput = async (message: string): Promise<SecurityResponse> => {
  const { data } = await apiClient.post<SecurityResponse>('/security/classify', { message });
  return data;
};

export const generateProposal = async (request: ProposalRequest): Promise<ProposalResponse> => {
  const { data } = await apiClient.post<ProposalResponse>('/proposal/generate', request);
  return data;
};
