/** Every backend reply: `statusCode` is the backend's own result code (under 400 = success). */
export interface ApiResponse<T = unknown> {
  statusCode: number;
  message?: string;
  data?: T;
  errors?: string[];
}

/** `status` of a request error when no reply arrived (axiosBaseQuery). */
export const NETWORK_ERROR = "NETWORK_ERROR";
