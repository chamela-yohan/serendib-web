import client from './client'
import type { ApiResponse, Trip, CreateTripRequest, Itinerary } from '@/types'

export const tripsApi = {
  getMyTrips: async (): Promise<Trip[]> => {
    const res = await client.get<ApiResponse<Trip[]>>('/trips')
    return res.data.data!
  },
  getTrip: async (id: string): Promise<Trip> => {
    const res = await client.get<ApiResponse<Trip>>(`/trips/${id}`)
    return res.data.data!
  },
  createTrip: async (data: CreateTripRequest): Promise<Trip> => {
    const res = await client.post<ApiResponse<Trip>>('/trips', data)
    return res.data.data!
  },
  deleteTrip: async (id: string): Promise<void> => {
    await client.delete(`/trips/${id}`)
  },
  generateItinerary: async (tripId: string): Promise<Itinerary> => {
    const res = await client.post<ApiResponse<Itinerary>>(`/itineraries/generate/${tripId}`)
    return res.data.data!
  },
  getItinerary: async (tripId: string): Promise<Itinerary> => {
    const res = await client.get<ApiResponse<Itinerary>>(`/itineraries/trip/${tripId}`)
    return res.data.data!
  },
}