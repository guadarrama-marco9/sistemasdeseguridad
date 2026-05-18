import { useState } from 'react'
import { Video, VideoOff, Camera, Maximize2, Play, Pause, Film, Calendar, Clock, Download, Trash2 } from 'lucide-react'
import { cn } from '../utils/cn'

export default function Videovigilancia() {
  const [view, setView] = useState('live') // 'live' or 'recordings'
  const [cameras, setCameras] = useState([
    { id: 1, name: 'Cámara Principal - Entrada', status: 'active', location: 'Entrada Principal', ip: '192.168.1.254' },
    { id: 2, name: 'Cámara 2 - Parking', status: 'active', location: 'Área de Parking', ip: '192.168.1.254' },
    { id: 3, name: 'Cámara 3 - Recepción', status: 'inactive', location: 'Recepción', ip: '192.168.1.254' },
    { id: 4, name: 'Cámara 4 - Servidores', status: 'active', location: 'Sala de Servidores', ip: '192.168.1.103' },
  ])

  const [selectedCamera, setSelectedCamera] = useState(null)
  const [isRecording, setIsRecording] = useState({})
  const [recordings, setRecordings] = useState([
    { id: 1, cameraId: 1, cameraName: 'Cámara Principal - Entrada', date: '2024-05-18', time: '14:30', duration: '01:23:45', size: '245 MB' },
    { id: 2, cameraId: 1, cameraName: 'Cámara Principal - Entrada', date: '2024-05-18', time: '13:15', duration: '00:45:30', size: '120 MB' },
    { id: 3, cameraId: 2, cameraName: 'Cámara 2 - Parking', date: '2024-05-18', time: '12:00', duration: '02:10:15', size: '320 MB' },
    { id: 4, cameraId: 4, cameraName: 'Cámara 4 - Servidores', date: '2024-05-17', time: '18:00', duration: '03:00:00', size: '450 MB' },
    { id: 5, cameraId: 1, cameraName: 'Cámara Principal - Entrada', date: '2024-05-17', time: '09:00', duration: '01:30:00', size: '280 MB' },
  ])

  const toggleRecording = (cameraId) => {
    setIsRecording(prev => ({
      ...prev,
      [cameraId]: !prev[cameraId]
    }))
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Videovigilancia</h1>
        <p className="text-gray-600">Monitoreo de cámaras de seguridad en tiempo real</p>
      </div>

      {/* View Toggle */}
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setView('live')}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-lg transition-all",
            view === 'live' ? "bg-primary text-white" : "bg-white text-gray-700 hover:bg-gray-100"
          )}
        >
          <Video className="w-5 h-5" />
          <span>En Vivo</span>
        </button>
        <button
          onClick={() => setView('recordings')}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-lg transition-all",
            view === 'recordings' ? "bg-primary text-white" : "bg-white text-gray-700 hover:bg-gray-100"
          )}
        >
          <Film className="w-5 h-5" />
          <span>Grabaciones</span>
        </button>
      </div>

      {view === 'live' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {cameras.map((camera) => (
              <div
                key={camera.id}
                className={cn(
                  "bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg",
                  selectedCamera === camera.id && "ring-2 ring-primary"
                )}
              >
                {/* Camera Feed Placeholder */}
                <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                  {camera.status === 'active' ? (
                    <div className="text-center">
                      <Camera className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">Señal en vivo</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <VideoOff className="w-12 h-12 text-red-500 mx-auto mb-2" />
                      <p className="text-red-400 text-sm">Sin señal</p>
                    </div>
                  )}

                  {/* Recording Indicator */}
                  {isRecording[camera.id] && (
                    <div className="absolute top-2 left-2 flex items-center space-x-1 bg-red-600 text-white px-2 py-1 rounded text-xs">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      <span>REC</span>
                    </div>
                  )}

                  {/* Status Badge */}
                  <div className={cn(
                    "absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold",
                    camera.status === 'active' ? "bg-green-500 text-white" : "bg-red-500 text-white"
                  )}>
                    {camera.status === 'active' ? 'Activa' : 'Inactiva'}
                  </div>
                </div>

                {/* Camera Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{camera.name}</h3>
                  <p className="text-sm text-gray-500 mb-1">{camera.location}</p>
                  <p className="text-xs text-gray-400 mb-3">IP: {camera.ip}</p>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleRecording(camera.id)}
                      disabled={camera.status !== 'active'}
                      className={cn(
                        "flex-1 flex items-center justify-center space-x-1 px-3 py-2 rounded-lg text-sm transition-all",
                        isRecording[camera.id]
                          ? "bg-red-500 text-white hover:bg-red-600"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                        camera.status !== 'active' && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      {isRecording[camera.id] ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>Detener</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Grabar</span>
                        </>
                      )}
                    </button>

                    <button
                      disabled={camera.status !== 'active'}
                      className="flex items-center justify-center px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Cámaras Activas</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {cameras.filter(c => c.status === 'active').length}
                  </p>
                </div>
                <Video className="w-10 h-10 text-green-500" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Grabando</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {Object.values(isRecording).filter(Boolean).length}
                  </p>
                </div>
                <Camera className="w-10 h-10 text-red-500" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Cámaras</p>
                  <p className="text-3xl font-bold text-gray-800">{cameras.length}</p>
                </div>
                <Video className="w-10 h-10 text-primary" />
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Recordings View */
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Grabaciones Guardadas</h2>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Todas las cámaras</option>
                {cameras.map(camera => (
                  <option key={camera.id} value={camera.id}>{camera.name}</option>
                ))}
              </select>
              <input
                type="date"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Cámara</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Hora</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Duración</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tamaño</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recordings.map((recording) => (
                  <tr key={recording.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Film className="w-5 h-5 text-primary mr-2" />
                        <span className="font-medium text-gray-900">{recording.cameraName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      {recording.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      {recording.time}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{recording.duration}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{recording.size}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex space-x-2">
                        <button className="flex items-center space-x-1 px-3 py-1 bg-primary text-white rounded-lg hover:bg-blue-700 transition-all">
                          <Play className="w-4 h-4" />
                          <span>Reproducir</span>
                        </button>
                        <button className="flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
