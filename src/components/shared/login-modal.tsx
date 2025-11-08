import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LoginForm } from "@/features/auth/components/login-form";
import { authService } from "@/features/auth/services/auth-service";
import type { LoginFormData } from "@/features/auth/schemas/login-schema";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const handleLogin = async (data: LoginFormData) => {
    await authService.login(data);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Welcome Back</DialogTitle>
          <DialogDescription>
            Sign in to your BookTix account to continue
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <LoginForm
            onSubmit={handleLogin}
            onCancel={handleCancel}
            isOpen={open}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
