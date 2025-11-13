import { useEffect, useState } from 'react'
import type { Customer } from '../../types'
import { listCustomers, createCustomer, updateCustomer, deleteCustomer } from '../../api/customers'

export default function CustomersPage(){
  const [customers, setCustomers] = useState<Customer[]>([])
  const [form, setForm] = useState<Customer>({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)

  async function refresh(){
    setLoading(true)
    try {
      const data = await listCustomers()
      setCustomers(data)
    } finally { setLoading(false) }
  }

  useEffect(() => { void refresh() }, [])

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if(!form.name || !form.email) return
    const created = await createCustomer(form)
    setForm({ name: '', email: '', phone: '' })
    setCustomers(prev => [created, ...prev])
  }

  async function onUpdate(c: Customer){
    const name = prompt('New name', c.name) || c.name
    const email = prompt('New email', c.email) || c.email
    const phone = prompt('New phone', c.phone || '') || c.phone
    const updated = await updateCustomer(c.id!, { ...c, name, email, phone })
    setCustomers(prev => prev.map(x => x.id === c.id ? updated : x))
  }

  async function onDelete(id?: number){
    if(!id) return
    if(!confirm('Delete this customer?')) return
    await deleteCustomer(id)
    setCustomers(prev => prev.filter(x => x.id !== id))
  }

  return (
    <div>
      <h2>Customers</h2>

      <form onSubmit={onSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>
                  <button className="secondary" onClick={() => void onUpdate(c)}>Edit</button>{' '}
                  <button onClick={() => void onDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
