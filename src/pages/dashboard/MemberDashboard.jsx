import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadDashboardData } from '../../store/dataSlice'
import Loader from '../../components/Loader'

export default function MemberDashboard() {
  const dispatch = useDispatch()
  const { loading, members } = useSelector(s => s.data)
  const user = members[0] // pick the first as this is a dummy demo

  useEffect(() => { dispatch(loadDashboardData()) }, [dispatch])

  if (loading) return <Loader label="Loading member data..." />
  if (!user) return <div className="text-gray-600">No member data found.</div>

  return (
    <div className="space-y-6">
      <section className="bg-white rounded shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Points Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card label="Current Points" value={user.points} />
          <Card label="Tier" value={user.tier} />
          <Card label="Lifetime Points" value={user.lifetimePoints} />
        </div>
      </section>

      <section className="bg-white rounded shadow p-4">
        <h3 className="text-lg font-semibold mb-2">Recent Activity</h3>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          {user.activity.map((a, i) => <li key={i}>{a}</li>)}
        </ul>
      </section>
    </div>
  )
}

function Card({ label, value }) {
  return (
    <div className="p-4 border rounded">
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  )
}
