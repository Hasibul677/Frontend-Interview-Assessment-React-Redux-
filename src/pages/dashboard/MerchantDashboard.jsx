import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadDashboardData, approvePurchase, setActionLoading, setContributionRate } from '../../store/dataSlice'
import Loader from '../../components/Loader'

export default function MerchantDashboard() {
  const dispatch = useDispatch()
  const { loading, purchases, members, notifications, merchantSettings, actionLoading } = useSelector(s => s.data)
  const [query, setQuery] = useState('')
  const [rate, setRate] = useState(merchantSettings.contributionRate)
  const [savingRate, setSavingRate] = useState(false)

  useEffect(() => { dispatch(loadDashboardData()) }, [dispatch])
  useEffect(() => { setRate(merchantSettings.contributionRate) }, [merchantSettings.contributionRate])

  const filteredMembers = useMemo(() => {
    const q = query.toLowerCase().trim()
    return members.filter(m => m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q))
  }, [members, query])

  if (loading) return <Loader label="Loading merchant data..." />

  const onApprove = (id) => {
    dispatch(setActionLoading({ id, loading: true }))
    setTimeout(() => {
      dispatch(approvePurchase(id))
      dispatch(setActionLoading({ id, loading: false }))
    }, 700)
  }

  const onSaveRate = (e) => {
    e.preventDefault()
    const val = Number(rate)
    if (isNaN(val) || val < 0 || val > 100) return alert('Rate must be 0-100')
    setSavingRate(true)
    setTimeout(() => {
      dispatch(setContributionRate(val))
      setSavingRate(false)
    }, 700)
  }

  return (
    <div className="space-y-8">
      {/* Approve Purchases */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Approve Purchases</h2>
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full">
            <thead className="bg-gray-50 text-left text-sm text-gray-600">
              <tr>
                <th className="py-2 px-4">ID</th>
                <th className="py-2 px-4">Customer</th>
                <th className="py-2 px-4">Amount</th>
                <th className="py-2 px-4">Status</th>
                <th className="py-2 px-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="py-2 px-4">{p.id}</td>
                  <td className="py-2 px-4">{p.customer}</td>
                  <td className="py-2 px-4">${p.amount.toFixed(2)}</td>
                  <td className="py-2 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs ${p.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-2 px-4">
                    {p.status === 'pending' ? (
                      <button
                        className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm disabled:opacity-60"
                        disabled={actionLoading[p.id]}
                        onClick={() => onApprove(p.id)}>
                        {actionLoading[p.id] ? 'Approving...' : 'Approve'}
                      </button>
                    ) : (
                      <span className="text-sm text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lookup Customer */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Lookup Customer</h2>
        <div className="bg-white rounded shadow p-4">
          <input className="w-full border rounded px-3 py-2 mb-3" placeholder="Search by name or email..."
            value={query} onChange={e => setQuery(e.target.value)} />
          {query && (
            <p className="text-sm text-gray-600 mb-2">{filteredMembers.length} result(s)</p>
          )}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50 text-left text-sm text-gray-600">
                <tr>
                  <th className="py-2 px-4">ID</th>
                  <th className="py-2 px-4">Name</th>
                  <th className="py-2 px-4">Email</th>
                  <th className="py-2 px-4">Points</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map(m => (
                  <tr key={m.id} className="border-t">
                    <td className="py-2 px-4">{m.id}</td>
                    <td className="py-2 px-4">{m.name}</td>
                    <td className="py-2 px-4">{m.email}</td>
                    <td className="py-2 px-4">{m.points}</td>
                  </tr>
                ))}
                {filteredMembers.length === 0 && (
                  <tr><td className="py-3 px-4 text-gray-500" colSpan="4">No results</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Contribution Rate */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Set Contribution Rate</h2>
        <form onSubmit={onSaveRate} className="bg-white rounded shadow p-4 flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-sm mb-1">Contribution Rate (%)</label>
            <input type="number" className="w-full border rounded px-3 py-2"
              value={rate} onChange={e => setRate(e.target.value)} min="0" max="100" />
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            {savingRate ? 'Saving...' : 'Save'}
          </button>
        </form>
      </section>

      {/* Notifications */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Notifications</h2>
        <div className="bg-white rounded shadow divide-y">
          {notifications.map(n => (
            <div key={n.id} className="p-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-gray-600">{n.message}</p>
              </div>
              <span className="text-xs text-gray-500">{n.time}</span>
            </div>
          ))}
          {notifications.length === 0 && <div className="p-3 text-sm text-gray-500">No notifications</div>}
        </div>
      </section>
    </div>
  )
}
