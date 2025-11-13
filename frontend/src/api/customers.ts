import { apiClient } from './client'
import type { Customer } from '../types'

export async function listCustomers(): Promise<Customer[]> {
  const { data } = await apiClient.get('/customers')
  return data
}

export async function createCustomer(customer: Customer): Promise<Customer> {
  const { data } = await apiClient.post('/customers', customer)
  return data
}

export async function updateCustomer(id: number, customer: Customer): Promise<Customer> {
  const { data } = await apiClient.put(`/customers/${id}`, customer)
  return data
}

export async function deleteCustomer(id: number): Promise<void> {
  await apiClient.delete(`/customers/${id}`)
}
