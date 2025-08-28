import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../components/Loader'
import { loadDashboardData, clearError } from './../../store/dataSlice';

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const { loading, error, users, merchants, purchases, notifications, members } = useSelector(s => s.data)

  useEffect(() => {
    console.log("Dispatching loadDashboardData")
    dispatch(loadDashboardData())
  }, [dispatch])

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  console.log("Redux data state:", { 
    loading, 
    error, 
    usersCount: users?.length, 
    merchantsCount: merchants?.length,
    purchasesCount: purchases?.length,
    notificationsCount: notifications?.length,
    membersCount: members?.length
  })

  if (loading) return <Loader label="Loading admin data..." />
  
  if (error) {
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-lg border border-red-200">
        <h3 className="text-lg font-semibold mb-2">Error Loading Data</h3>
        <p className="mb-4">{error}</p>
        <p className="mb-4 text-sm">Check browser console for detailed error information.</p>
        <button
          onClick={() => dispatch(loadDashboardData())}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
        >
          Retry Loading Data
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Debug info */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-blue-800">Loaded Data Summary:</h3>
        <p className="text-sm text-blue-600">
          Users: {users.length} | Merchants: {merchants.length} | 
          Purchases: {purchases.length} | Notifications: {notifications.length} | 
          Members: {members.length}
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3">Users ({users.length})</h2>
        {users.length === 0 ? (
          <div className="bg-yellow-50 p-4 rounded-lg text-yellow-700">
            No users data available. Check if users.json exists in public/data folder.
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded text-xs ${
                        u.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Merchants ({merchants.length})</h2>
        {merchants.length === 0 ? (
          <div className="bg-yellow-50 p-4 rounded-lg text-yellow-700">
            No merchants data available. Please check:
            <ul className="list-disc list-inside mt-2 text-sm">
              <li>merchants.json exists in public/data folder</li>
              <li>The file contains valid JSON array</li>
              <li>Check browser console for fetch errors</li>
            </ul>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tier</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {merchants.map(m => (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{m.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{m.storeName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{m.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                        {m.tier}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}