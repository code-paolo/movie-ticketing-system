import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ReportForm } from "./report-form";
import { type ReportFormData } from "../schemas/report-schema";
import toast from "react-hot-toast";

interface ReportIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportIssueModal = ({
  isOpen,
  onClose,
}: ReportIssueModalProps) => {
  const handleSubmit = async (data: ReportFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Report data:", data);

    // Close modal
    onClose();

    // Show success message
    toast.success("Report submitted successfully!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} modal>
      <DialogContent
        showCloseButton={true}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Report an Issue</DialogTitle>
          <DialogDescription>
            Help us improve by reporting any issues you encounter.
          </DialogDescription>
        </DialogHeader>

        <ReportForm
          onSubmit={handleSubmit}
          onCancel={onClose}
          isOpen={isOpen}
        />
      </DialogContent>
    </Dialog>
  );
};
