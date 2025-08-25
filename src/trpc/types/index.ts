declare global {
  interface TRPCResponse<T> {
    data: T | null;
    message: Message | null;
    status: "success" | "error";
  }
}

export {};
