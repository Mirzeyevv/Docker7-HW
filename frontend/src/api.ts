import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE, 
  withCredentials: false,
});


export async function post<T>(url: string, body: any): Promise<T> {
  const r = await api.post(url, body);
  return r.data as T;
}
