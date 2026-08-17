const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000';

class ApiClient {
  private getHeaders(customHeaders: HeadersInit = {}): HeadersInit {
    const headers: Record<string, string> = {
      ...customHeaders as Record<string, string>,
    };
    
    const token = localStorage.getItem('skintwin_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  public getFullUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    if (path.startsWith('/uploads')) {
      return `${API_BASE_URL}${path}`;
    }
    return `${API_BASE_URL}/api${path.startsWith('/') ? path : `/${path}`}`;
  }

  async get<T>(path: string): Promise<T> {
    const res = await fetch(this.getFullUrl(path), {
      method: 'GET',
      headers: this.getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Network request failed');
    }
    return res.json();
  }

  async post<T>(path: string, body?: any, isFormData: boolean = false): Promise<T> {
    const headers = isFormData 
      ? this.getHeaders() 
      : this.getHeaders({ 'Content-Type': 'application/json' });

    const res = await fetch(this.getFullUrl(path), {
      method: 'POST',
      headers,
      body: isFormData ? body : JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Network request failed');
    }
    return res.json();
  }

  async put<T>(path: string, body?: any): Promise<T> {
    const res = await fetch(this.getFullUrl(path), {
      method: 'PUT',
      headers: this.getHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Network request failed');
    }
    return res.json();
  }

  async delete<T>(path: string): Promise<T> {
    const res = await fetch(this.getFullUrl(path), {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Network request failed');
    }
    return res.json();
  }
}

export const apiClient = new ApiClient();
