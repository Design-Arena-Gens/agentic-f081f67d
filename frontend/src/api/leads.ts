import { apiClient } from './client'
import type { Lead } from '../types'

export async function listLeads(): Promise<Lead[]> {
  const { data } = await apiClient.get('/leads')
  return data
}

export async function createLead(lead: Lead): Promise<Lead> {
  const { data } = await apiClient.post('/leads', lead)
  return data
}

export async function updateLead(id: number, lead: Lead): Promise<Lead> {
  const { data } = await apiClient.put(`/leads/${id}`, lead)
  return data
}

export async function deleteLead(id: number): Promise<void> {
  await apiClient.delete(`/leads/${id}`)
}
