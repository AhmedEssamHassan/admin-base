import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000",
});

export type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
};

export type PageResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
export const UsersApi = {
  list(params?: { page?: number; pageSize?: number }) {
    return api.get<PageResult<User>>("/users", { params }).then((r) => r.data);
  },
  get(id: string) {
    return api.get<User>(`/users/${id}`).then((r) => r.data);
  },
  create(data: Omit<User, "id">) {
    return api.post<User>("/users", data).then((r) => r.data);
  },
  update(id: string, data: Partial<Omit<User, "id">>) {
    return api.put<User>(`/users/${id}`, data).then((r) => r.data);
  },
  delete(id: string) {
    return api.delete<void>(`/users/${id}`).then(() => undefined);
  },
};
