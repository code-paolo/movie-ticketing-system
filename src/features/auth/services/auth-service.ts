import toast from "react-hot-toast";
import type { LoginFormData } from "../schemas/login-schema";

export const authService = {
  async login(data: LoginFormData): Promise<void> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // MVP: Just show success message, no actual authentication
    toast.success(`Login successful! Welcome back, ${data.email}!`);
  },
};
