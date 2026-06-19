// == Auth ======================================================
export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface LoginRequest {
  email: string
  password: string
}

// == Generic API wrapper =======================================
export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T | null
}

// == Trips =====================================================
export type TravelStyle    = 'COMFORT' | 'BUDGET' | 'LUXURY'
export type GroupType      = 'SOLO' | 'COUPLE' | 'FAMILY' | 'FRIENDS'
export type AdventureLevel = 'LOW' | 'MEDIUM' | 'HIGH'
export type TripStatus     = 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

export interface Trip {
  id: string
  title: string
  startLocation: string
  numberOfDays: number
  budgetUsd: number
  travelStyle: TravelStyle
  groupType: GroupType
  adventureLevel: AdventureLevel
  status: TripStatus
  aiSummary?: string
  foodPreferences?: string
  healthConditions?: string
  createdAt: string
  updatedAt: string
}

export interface CreateTripRequest {
  title: string
  startLocation: string
  numberOfDays: number
  budgetUsd: number
  travelStyle: TravelStyle
  groupType: GroupType
  adventureLevel: AdventureLevel
  foodPreferences?: string
  healthConditions?: string
}

// == Itinerary =================================================
export interface Itinerary {
  id: string
  tripId: string
  content: string
  generatedAt: string
}

// == Emergency =================================================
export type EmergencyType =
  | 'HOSPITAL' | 'POLICE' | 'FIRE'
  | 'AMBULANCE' | 'TOURIST_POLICE' | 'COAST_GUARD'

export interface EmergencyService {
  id: string
  name: string
  type: EmergencyType
  phone: string
  phone2?: string
  address: string
  district: string
  province: string
  latitude: number
  longitude: number
  is24h: boolean
  notes?: string
}

export interface SosAlert {
  id: string
  userId: string
  latitude: number
  longitude: number
  message: string
  status: string
  createdAt: string
}