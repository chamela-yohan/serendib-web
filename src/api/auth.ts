import client from './client'
import type { ApiResponse, AuthResponse, LoginRequest, RegisterRequest } from '@/types'

export const authApi = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const res = await client.post<ApiResponse<AuthResponse>>('/auth/register', data)
    return res.data.data!
  },
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const res = await client.post<ApiResponse<AuthResponse>>('/auth/login', data)
    return res.data.data!
  },
}