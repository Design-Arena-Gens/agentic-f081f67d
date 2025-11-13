import { useEffect, useState } from 'react'
import type { Lead } from '../../types'
import { listLeads, createLead, updateLead, deleteLead } from '../../api/leads'

const statuses: Lead['status'][] = ['NEW','CONTACTED','QUALIFIED','LOST','WON']

export default function LeadsPage(){
  const [leads, setLeads] = useState<Lead[]>([])
  const [form, setForm] = useState<Lead>({ name: '', status: 'NEW', notes: '' })
  const [loading, setLoading] = useState(false)

  async function refresh(){
    setLoading(true)
    try {
      const data = await listLeads()
      setLeads(data)
    } finally { setLoading(false) }
  }

  useEffect(() => { void refresh() }, [])

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if(!form.name) return
    const created = await createLead(form)
    setForm({ name: '', status: 'NEW', notes: '' })
    setLeads(prev => [created, ...prev])
  }

  async function onUpdate(l: Lead){
    const name = prompt('New name', l.name) || l.name
    const status = (prompt('Status (NEW, CONTACTED, QUALIFIED, LOST, WON)', l.status) as Lead['status']) || l.status
    const notes = prompt('Notes', l.notes || '') || l.notes
    const updated = await updateLead(l.id!, { ...l, name, status, notes })
    setLeads(prev => prev.map(x => x.id === l.id ? updated : x))
  }

  async function onDelete(id?: number){
    if(!id) return
    if(!confirm('Delete this lead?')) return
    await deleteLead(id)
    setLeads(prev => prev.filter(x => x.id !== id))
  }

  return (
    <div>
      <h2>Leads</h2>

      <form onSubmit={onSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Lead['status'] })}>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(l => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.name}</td>
                <td>{l.status}</td>
                <td>{l.notes}</td>
                <td>
                  <button className="secondary" onClick={() => void onUpdate(l)}>Edit</button>{' '}
                  <button onClick={() => void onDelete(l.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
