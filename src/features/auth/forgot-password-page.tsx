import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  emailSchema,
  verifyCodeSchema,
  resetPasswordSchema,
  type EmailFormData,
  type VerifyCodeFormData,
  type ResetPasswordFormData,
} from "./schemas/forgot-password-schema";

type Step = "email" | "verify" | "reset" | "success";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>("email");
  const [userEmail, setUserEmail] = useState("");

  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const verifyForm = useForm<VerifyCodeFormData>({
    resolver: zodResolver(verifyCodeSchema),
  });

  const resetForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handleEmailSubmit = async (data: EmailFormData) => {
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate sending email
      console.log("Sending reset code to:", data.email);

      setUserEmail(data.email);
      setCurrentStep("verify");
      toast.success(`A verification code has been sent to ${data.email}`);
    } catch (error) {
      toast.error("Failed to send verification code. Please try again.");
    }
  };

  const handleVerifySubmit = async (data: VerifyCodeFormData) => {
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate code verification
      console.log("Verifying code:", data.code);

      setCurrentStep("reset");
      toast.success("Code verified! Please enter your new password");
    } catch (error) {
      toast.error("Invalid verification code. Please try again.");
    }
  };

  const handleResetSubmit = async (_data: ResetPasswordFormData) => {
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate password reset
      console.log("Resetting password for:", userEmail);

      setCurrentStep("success");
      toast.success("Your password has been successfully reset!");
    } catch (error) {
      toast.error("Failed to reset password. Please try again.");
    }
  };

  const handleResendCode = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success(`A new verification code has been sent to ${userEmail}`);
    } catch (error) {
      toast.error("Failed to resend code. Please try again.");
    }
  };

  const handleBackToLogin = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Card className="w-full max-w-md p-8">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold mb-2">
            {currentStep === "email" && "Forgot Password?"}
            {currentStep === "verify" && "Verify Code"}
            {currentStep === "reset" && "Reset Password"}
            {currentStep === "success" && "Success!"}
          </h1>
          <p className="text-muted-foreground">
            {currentStep === "email" &&
              "Enter your email address and we'll send you a verification code"}
            {currentStep === "verify" &&
              "Enter the 6-digit code sent to your email"}
            {currentStep === "reset" &&
              "Create a new password for your account"}
            {currentStep === "success" &&
              "Your password has been successfully reset"}
          </p>
        </div>

        {/* Step 1: Email Input */}
        {currentStep === "email" && (
          <form
            onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...emailForm.register("email")}
                className={
                  emailForm.formState.errors.email ? "border-destructive" : ""
                }
              />
              {emailForm.formState.errors.email && (
                <p className="text-sm text-destructive">
                  {emailForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Button
                type="submit"
                disabled={emailForm.formState.isSubmitting}
                className="w-full"
              >
                {emailForm.formState.isSubmitting
                  ? "Sending Code..."
                  : "Send Verification Code"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={handleBackToLogin}
                className="w-full"
              >
                Back to Login
              </Button>
            </div>
          </form>
        )}

        {/* Step 2: Verify Code */}
        {currentStep === "verify" && (
          <form
            onSubmit={verifyForm.handleSubmit(handleVerifySubmit)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="code" className="text-sm font-medium">
                Verification Code
              </label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                maxLength={6}
                {...verifyForm.register("code")}
                className={
                  verifyForm.formState.errors.code
                    ? "border-destructive text-center text-2xl tracking-widest"
                    : "text-center text-2xl tracking-widest"
                }
              />
              {verifyForm.formState.errors.code && (
                <p className="text-sm text-destructive">
                  {verifyForm.formState.errors.code.message}
                </p>
              )}
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Didn't receive the code?{" "}
              <button
                type="button"
                onClick={handleResendCode}
                className="text-primary font-semibold hover:underline underline-offset-2"
              >
                Resend
              </button>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Button
                type="submit"
                disabled={verifyForm.formState.isSubmitting}
                className="w-full"
              >
                {verifyForm.formState.isSubmitting
                  ? "Verifying..."
                  : "Verify Code"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setCurrentStep("email")}
                className="w-full"
              >
                Back
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Reset Password */}
        {currentStep === "reset" && (
          <form
            onSubmit={resetForm.handleSubmit(handleResetSubmit)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                New Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...resetForm.register("password")}
                className={
                  resetForm.formState.errors.password
                    ? "border-destructive"
                    : ""
                }
              />
              {resetForm.formState.errors.password && (
                <p className="text-sm text-destructive">
                  {resetForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm Password
              </label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                {...resetForm.register("confirmPassword")}
                className={
                  resetForm.formState.errors.confirmPassword
                    ? "border-destructive"
                    : ""
                }
              />
              {resetForm.formState.errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {resetForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Button
                type="submit"
                disabled={resetForm.formState.isSubmitting}
                className="w-full"
              >
                {resetForm.formState.isSubmitting
                  ? "Resetting..."
                  : "Reset Password"}
              </Button>
            </div>
          </form>
        )}

        {/* Step 4: Success */}
        {currentStep === "success" && (
          <div className="space-y-6 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-6">
                <svg
                  className="w-16 h-16 text-green-600 dark:text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <p className="text-muted-foreground">
              You can now sign in with your new password
            </p>
            <Button onClick={handleBackToLogin} className="w-full">
              Back to Login
            </Button>
          </div>
        )}

        {/* Progress Indicator */}
        {currentStep !== "success" && (
          <div className="mt-8 flex justify-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${
                currentStep === "email"
                  ? "bg-primary"
                  : "bg-muted-foreground/30"
              }`}
            />
            <div
              className={`h-2 w-2 rounded-full ${
                currentStep === "verify"
                  ? "bg-primary"
                  : "bg-muted-foreground/30"
              }`}
            />
            <div
              className={`h-2 w-2 rounded-full ${
                currentStep === "reset"
                  ? "bg-primary"
                  : "bg-muted-foreground/30"
              }`}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
