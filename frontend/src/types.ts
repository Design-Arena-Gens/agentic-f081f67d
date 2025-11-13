export interface Customer {
  id?: number
  name: string
  email: string
  phone?: string
}

export interface Lead {
  id?: number
  name: string
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'LOST' | 'WON'
  notes?: string
}
