import { apiClient } from './apiClient';
import {
  User, SkinProfile, SkinObservation, Product, Routine,
  IngredientExtractResponse, IngredientDetail, AIRoutineReview,
  AIRoutineOptimize, AIProgressReport, AIChatMessage, SafetyCheckResponse
} from '../types';

export const authService = {
  async register(name: string, email: string, password: string): Promise<{ access_token: string; user: User }> {
    const res = await apiClient.post<{ access_token: string; user: User }>('/auth/register', { name, email, password });
    localStorage.setItem('skintwin_token', res.access_token);
    localStorage.setItem('skintwin_user', JSON.stringify(res.user));
    return res;
  },

  async login(email: string, password: string): Promise<{ access_token: string; user: User }> {
    const res = await apiClient.post<{ access_token: string; user: User }>('/auth/login', { email, password });
    localStorage.setItem('skintwin_token', res.access_token);
    localStorage.setItem('skintwin_user', JSON.stringify(res.user));
    return res;
  },

  async getCurrentUser(): Promise<User> {
    return apiClient.get<User>('/auth/me');
  },

  logout(): void {
    localStorage.removeItem('skintwin_token');
    localStorage.removeItem('skintwin_user');
  },

  getStoredUser(): User | null {
    const stored = localStorage.getItem('skintwin_user');
    return stored ? JSON.parse(stored) : null;
  }
};

export const skinService = {
  async getProfile(): Promise<SkinProfile> {
    return apiClient.get<SkinProfile>('/profile');
  },

  async updateProfile(data: Partial<SkinProfile>): Promise<SkinProfile> {
    return apiClient.put<SkinProfile>('/profile', data);
  },

  async analyzeSkin(formData: FormData): Promise<SkinObservation> {
    return apiClient.post<SkinObservation>('/skin/analyze', formData, true);
  },

  async getObservationHistory(): Promise<SkinObservation[]> {
    return apiClient.get<SkinObservation[]>('/skin/history');
  },

  async getObservation(id: string): Promise<SkinObservation> {
    return apiClient.get<SkinObservation>(`/skin/${id}`);
  },

  async deleteObservation(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/skin/${id}`);
  }
};

export const productService = {
  async getProducts(category?: string): Promise<Product[]> {
    const query = category ? `?category=${encodeURIComponent(category)}` : '';
    return apiClient.get<Product[]>(`/products${query}`);
  },

  async getProduct(id: string): Promise<Product> {
    return apiClient.get<Product>(`/products/${id}`);
  },

  async createProduct(product: Omit<Product, 'id' | 'user_id' | 'created_at'>): Promise<Product> {
    return apiClient.post<Product>('/products', product);
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    return apiClient.put<Product>(`/products/${id}`, product);
  },

  async deleteProduct(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/products/${id}`);
  }
};

export const routineService = {
  async getRoutine(): Promise<Routine> {
    return apiClient.get<Routine>('/routine');
  },

  async saveRoutine(routine: { morning: any[]; night: any[] }): Promise<Routine> {
    return apiClient.put<Routine>('/routine', routine);
  }
};

export const ingredientService = {
  async extractIngredients(formData: FormData): Promise<IngredientExtractResponse> {
    return apiClient.post<IngredientExtractResponse>('/ingredients/extract', formData, true);
  },

  async explainIngredient(ingredientName: string): Promise<IngredientDetail> {
    return apiClient.post<IngredientDetail>('/ingredients/explain', { ingredient_name: ingredientName });
  }
};

export const aiService = {
  async reviewRoutine(): Promise<AIRoutineReview> {
    return apiClient.post<AIRoutineReview>('/ai/explain');
  },

  async optimizeRoutine(): Promise<AIRoutineOptimize> {
    return apiClient.post<AIRoutineOptimize>('/ai/generate-routine');
  },

  async getProgressReport(): Promise<AIProgressReport> {
    return apiClient.post<AIProgressReport>('/ai/progress-report');
  },

  async chat(message: string, history: AIChatMessage[] = []): Promise<{ response: string; sources: string[]; safety_validated: boolean }> {
    return apiClient.post('/ai/chat', { message, history });
  }
};

export const safetyService = {
  async checkSafety(payload: { routine?: any; products?: any[]; text_content?: string }): Promise<SafetyCheckResponse> {
    return apiClient.post<SafetyCheckResponse>('/safety/check', payload);
  }
};

export const privacyService = {
  async exportData(): Promise<any> {
    return apiClient.get('/privacy/export');
  },

  async deleteAllObservations(): Promise<{ message: string }> {
    return apiClient.delete('/privacy/observations');
  },

  async deleteAccount(): Promise<{ message: string }> {
    return apiClient.delete('/privacy/account');
  }
};
