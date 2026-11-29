import { apiClient } from '@/shared/services/api/apiClient';
import type {
  UserItem,
  UserListResponse,
  QueryUserParams,
  CreateUserPayload,
  CreateUserResponse,
  UpdateUserPayload,
  RetireUserPayload,
} from '../interfaces/users.types';

export const usersService = {
  async getUsers(params?: QueryUserParams): Promise<UserListResponse> {
    const response = await apiClient.get<UserListResponse>('/users', { params });
    return response.data;
  },

  async getUserById(id: string): Promise<UserItem> {
    const response = await apiClient.get<UserItem>(`/users/${id}`);
    return response.data;
  },

  async createUser(payload: CreateUserPayload): Promise<CreateUserResponse> {
    const response = await apiClient.post<CreateUserResponse>('/users', payload);
    return response.data;
  },

  async updateUser(id: string, payload: UpdateUserPayload): Promise<UserItem> {
    const response = await apiClient.patch<UserItem>(`/users/${id}`, payload);
    return response.data;
  },

  async retireUser(id: string, payload?: RetireUserPayload): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>(`/users/${id}/retire`, payload ?? {});
    return response.data;
  },

  async reactivateUser(id: string): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>(`/users/${id}/reactivate`);
    return response.data;
  },

  async resendActivation(id: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>(`/users/${id}/resend-activation`);
    return response.data;
  },
};
