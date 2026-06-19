import client from './client'
import type { ApiResponse, EmergencyService, SosAlert } from '@/types'

export const emergencyApi = {
  getContacts: async (): Promise<EmergencyService[]> => {
    const res = await client.get<ApiResponse<EmergencyService[]>>('/emergency/contacts')
    return res.data.data!
  },
  getNearby: async (lat: number, lng: number, type?: string): Promise<EmergencyService[]> => {
    const params: Record<string, string> = { lat: String(lat), lng: String(lng) }
    if (type) params.type = type
    const res = await client.get<ApiResponse<EmergencyService[]>>('/emergency/nearby', { params })
    return res.data.data!
  },
  triggerSos: async (lat: number, lng: number, message: string): Promise<SosAlert> => {
    const res = await client.post<ApiResponse<SosAlert>>('/emergency/sos', { latitude: lat, longitude: lng, message })
    return res.data.data!
  },
}