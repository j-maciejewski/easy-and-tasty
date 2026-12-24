"use client";

import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useId, useState } from "react";

import { toast } from "@/components/app/toast";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/components/ui";
import { FIELD_LIMITS, reportFormSchema } from "@/constants/formSchemas";
import { REPORT_REASON_LABELS } from "@/constants/reports";
import { useTRPC } from "@/trpc/react";

import type { LazyDialogProps } from "../useLazyDialog";

interface ReportMistakeDialogProps extends LazyDialogProps {
  recipeId: number;
}

export default function ReportMistakeDialog({
  recipeId,
  open,
  onOpenChange,
  returnFocus,
}: ReportMistakeDialogProps) {
  const api = useTRPC();
  const id = useId();
  const [message, setMessage] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();

  const { mutate, isPending } = useMutation(
    api.public.report.reportRecipe.mutationOptions({
      onSuccess: () => {
        toast.success("Thanks! Our editors will take a look.");
        setMessage("");
        setReason("");
        onOpenChange(false);
      },
      onError: ({ data, message }) =>
        setError(
          data
            ? message
            : "Your report couldn't be sent. Check your connection and try again.",
        ),
    }),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;

    const { data, error } = reportFormSchema.safeParse({
      message,
      reason: reason || undefined,
      website: new FormData(event.currentTarget).get("website"),
    });
    setError(error?.issues[0]?.message);
    if (data) mutate({ ...data, recipeId });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setError(undefined);
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        className="sm:max-w-md"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus();
        }}
      >
        <DialogHeader>
          <DialogTitle>Report a mistake</DialogTitle>
          <DialogDescription>
            Tell our editors what's wrong with this recipe. Reports are
            anonymous, so we can't reply.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor={`${id}-message`}>What's wrong?</Label>
            <Textarea
              id={`${id}-message`}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={FIELD_LIMITS.reportMessage}
              required
              className="max-h-60 min-h-24"
              aria-invalid={!!error}
              aria-describedby={`${id}-count${error ? ` ${id}-error` : ""}`}
            />
            <p id={`${id}-count`} className="text-muted-foreground text-sm">
              {message.length}/{FIELD_LIMITS.reportMessage}
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-reason`}>Kind of mistake (optional)</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger id={`${id}-reason`} className="w-full">
                <SelectValue placeholder="Choose one" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(REPORT_REASON_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div aria-hidden className="sr-only">
            <label>
              Leave this empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {error && (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-destructive text-sm"
            >
              {error}
            </p>
          )}
          <Button type="submit" aria-busy={isPending}>
            Send report
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
