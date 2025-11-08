import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { reportSchema, type ReportFormData } from "../schemas/report-schema";

interface ReportFormProps {
  onSubmit: (data: ReportFormData) => Promise<void>;
  onCancel: () => void;
  isOpen: boolean;
}

export const ReportForm = ({ onSubmit, onCancel, isOpen }: ReportFormProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      reportType: "",
      title: "",
      description: "",
    },
  });

  const screenshotFiles = watch("screenshot");

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const handleFormSubmit = async (data: ReportFormData) => {
    await onSubmit(data);
    reset();
  };

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="report-type" className="text-sm font-medium">
          Report Type <span className="text-destructive">*</span>
        </label>
        <Controller
          name="reportType"
          control={control}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                id="report-type"
                className={errors.reportType ? "border-destructive" : ""}
              >
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bug">Bug</SelectItem>
                <SelectItem value="feature">Feature Request</SelectItem>
                <SelectItem value="ui">UI/UX Issue</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="security">Security Concern</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors.reportType && (
          <p className="text-sm text-destructive">
            {errors.reportType.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          Title <span className="text-destructive">*</span>
        </label>
        <Input
          id="title"
          placeholder="Brief description of the issue"
          {...register("title")}
          className={errors.title ? "border-destructive" : ""}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          Description <span className="text-destructive">*</span>
        </label>
        <Textarea
          id="description"
          placeholder="Provide detailed information about the issue..."
          rows={5}
          {...register("description")}
          className={errors.description ? "border-destructive" : ""}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="screenshot" className="text-sm font-medium">
          Screenshot (Optional)
        </label>
        <Input
          id="screenshot"
          type="file"
          accept="image/*"
          {...register("screenshot")}
          className={
            errors.screenshot
              ? "border-destructive cursor-pointer"
              : "cursor-pointer"
          }
        />
        {screenshotFiles && screenshotFiles.length > 0 && (
          <p className="text-xs text-muted-foreground">
            Selected: {screenshotFiles[0].name}
          </p>
        )}
        {errors.screenshot && (
          <p className="text-sm text-destructive">
            {errors.screenshot.message}
          </p>
        )}
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Report"}
        </Button>
      </div>
    </form>
  );
};




