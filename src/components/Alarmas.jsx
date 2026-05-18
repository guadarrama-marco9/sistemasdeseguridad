import { useState } from 'react'
import { AlertTriangle, Bell, BellOff, CheckCircle, XCircle, Clock, MapPin, Plus } from 'lucide-react'
import { cn } from '../utils/cn'

export default function Alarmas() {
  const [alarms, setAlarms] = useState([
    { id: 1, type: 'intrusion', location: 'Entrada Principal', severity: 'high', status: 'active', timestamp: '2024-05-18 15:30', description: 'Movimiento detectado en zona restringida' },
    { id: 2, type: 'fire', location: 'Sala de Servidores', severity: 'critical', status: 'active', timestamp: '2024-05-18 15:25', description: 'Sensor de humo activado' },
    { id: 3, type: 'door', location: 'Puerta Trasera', severity: 'medium', status: 'resolved', timestamp: '2024-05-18 14:15', description: 'Puerta abierta fuera de horario' },
    { id: 4, type: 'intrusion', location: 'Parking', severity: 'low', status: 'resolved', timestamp: '2024-05-18 13:45', description: 'Vehículo no identificado' },
    { id: 5, type: 'system', location: 'Centro de Control', severity: 'medium', status: 'active', timestamp: '2024-05-18 12:30', description: 'Fallo en comunicación con cámara 3' },
  ])

  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredAlarms = alarms.filter(alarm => {
    const matchesSeverity = filterSeverity === 'all' || alarm.severity === filterSeverity
    const matchesStatus = filterStatus === 'all' || alarm.status === filterStatus
    return matchesSeverity && matchesStatus
  })

  const resolveAlarm = (alarmId) => {
    setAlarms(alarms.map(alarm =>
      alarm.id === alarmId ? { ...alarm, status: 'resolved' } : alarm
    ))
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-600'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'intrusion': return '🚨'
      case 'fire': return '🔥'
      case 'door': return '🚪'
      case 'system': return '⚙️'
      default: return '⚠️'
    }
  }

  const activeAlarms = alarms.filter(a => a.status === 'active')

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Sistema de Alarmas</h1>
        <p className="text-gray-600">Monitoreo y gestión de alertas de seguridad</p>
      </div>

      {/* Alert Banner for Active Alarms */}
      {activeAlarms.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
          <div className="flex items-center">
            <AlertTriangle className="w-6 h-6 text-red-500 mr-3" />
            <div>
              <p className="font-semibold text-red-800">
                {activeAlarms.length} Alarma{activeAlarms.length > 1 ? 's' : ''} Activa{activeAlarms.length > 1 ? 's' : ''}
              </p>
              <p className="text-sm text-red-600">
                {activeAlarms.filter(a => a.severity === 'critical').length} Crítica{activeAlarms.filter(a => a.severity === 'critical').length > 1 ? 's' : ''} • 
                {activeAlarms.filter(a => a.severity === 'high').length} Alta{activeAlarms.filter(a => a.severity === 'high').length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Alarmas</p>
              <p className="text-3xl font-bold text-gray-800">{alarms.length}</p>
            </div>
            <Bell className="w-10 h-10 text-primary" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Activas</p>
              <p className="text-3xl font-bold text-red-600">{activeAlarms.length}</p>
            </div>
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Resueltas</p>
              <p className="text-3xl font-bold text-green-600">
                {alarms.filter(a => a.status === 'resolved').length}
              </p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Críticas</p>
              <p className="text-3xl font-bold text-red-600">
                {alarms.filter(a => a.severity === 'critical').length}
              </p>
            </div>
            <AlertTriangle className="w-10 h-10 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Severidad:</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">Todas</option>
              <option value="critical">Crítica</option>
              <option value="high">Alta</option>
              <option value="medium">Media</option>
              <option value="low">Baja</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Estado:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">Todos</option>
              <option value="active">Activas</option>
              <option value="resolved">Resueltas</option>
            </select>
          </div>

          <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all ml-auto">
            <Plus className="w-5 h-5" />
            <span>Configurar Alarma</span>
          </button>
        </div>
      </div>

      {/* Alarms List */}
      <div className="space-y-4">
        {filteredAlarms.map((alarm) => (
          <div
            key={alarm.id}
            className={cn(
              "bg-white rounded-xl shadow-md p-6 border-l-4 transition-all hover:shadow-lg",
              alarm.status === 'active' ? getSeverityColor(alarm.severity) : 'bg-gray-300'
            )}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{getTypeIcon(alarm.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{alarm.description}</h3>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-semibold",
                      getSeverityBadge(alarm.severity)
                    )}>
                      {alarm.severity.charAt(0).toUpperCase() + alarm.severity.slice(1)}
                    </span>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-semibold",
                      alarm.status === 'active' ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                    )}>
                      {alarm.status === 'active' ? 'Activa' : 'Resuelta'}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {alarm.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {alarm.timestamp}
                    </div>
                  </div>
                </div>
              </div>

              {alarm.status === 'active' && (
                <div className="mt-4 md:mt-0 md:ml-4">
                  <button
                    onClick={() => resolveAlarm(alarm.id)}
                    className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Resolver</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAlarms.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <BellOff className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No hay alarmas</h3>
          <p className="text-gray-500">No se encontraron alarmas con los filtros seleccionados</p>
        </div>
      )}
    </div>
  )
}
