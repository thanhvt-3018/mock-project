import { z } from "zod";

export const linkTextSchema = z
  .string()
  .min(1, { error: "This field is required." })
  .max(100, { error: "Text must not exceed 100 characters." })
  .refine((v) => v.trim().length > 0, {
    error: "Please enter valid text content.",
  });

export const linkUrlSchema = z
  .string()
  .min(1, { error: "This field is required." })
  .min(5, { error: "URL must be at least 5 characters." })
  .max(2048, { error: "URL must not exceed 2048 characters." })
  .regex(/^https?:\/\//, {
    error: "Please enter a valid URL (e.g. https://example.com).",
  });

export interface LinkData {
  text: string;
  url: string;
}

export interface AddLinkDialogProps {
  isOpen: boolean;
  onSave: (data: LinkData) => void | Promise<void>;
  onCancel: () => void;
}
