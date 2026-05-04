// src/types/user.ts

export interface User {
  id: number;
  username: string;
  email: string;
  role?: string; // Por si manejás Admin/Usuario en la Food Store
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}