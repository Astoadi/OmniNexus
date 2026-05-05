export interface ApiResponse<T> {
  message?: string;
  data?: T;
  nextCursor?: string | null;
}
