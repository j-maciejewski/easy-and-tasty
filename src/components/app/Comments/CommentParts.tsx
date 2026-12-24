"use client";

import { Heart, X } from "lucide-react";
import { type ReactNode, useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";

import type { CommentItem } from "./Comments";

type Kind = "recipe" | "article";

const MAX_LENGTH = 256;

export const countLabel = (count: number) =>
  `${count} ${count === 1 ? "reply" : "replies"}`;

const focusOnMount = (element: HTMLTextAreaElement | null) => element?.focus();

export const CommentInput = ({
  value,
  onChange,
  className,
  placeholder,
  label,
  focused = false,
  children,
}: {
  value: string;
  onChange: (value: string) => void;
  className: string;
  placeholder?: string;
  label?: string;
  focused?: boolean;
  children: ReactNode;
}) => (
  <>
    <Textarea
      ref={focused ? focusOnMount : undefined}
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
      maxLength={MAX_LENGTH}
    />
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground text-sm">
        {value.length}/{MAX_LENGTH}
      </span>
      {children}
    </div>
  </>
);

interface LikesProps {
  comment: CommentItem;
  noun: string;
  isOwner: boolean;
  isSignedIn: boolean;
  onToggle: () => void;
}

/** The like button, or only the count on the reader's own comment */
export const Likes = ({
  comment: { likesCount, isLikedByUser: isLiked },
  noun,
  isOwner,
  isSignedIn,
  onToggle,
}: LikesProps) => {
  const likes = likesCount > 0 ? likesCount : "";

  if (isOwner) {
    if (!likes) return null;
    return (
      <div className="text-muted-foreground flex h-8 items-center gap-1 px-2">
        <Heart className="h-4 w-4" />
        <span className="text-xs">{likes}</span>
      </div>
    );
  }

  if (isSignedIn) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "h-8 gap-1",
          isLiked && "text-red-500 hover:text-red-600",
        )}
        onClick={onToggle}
        aria-label={`${isLiked ? "Unlike" : "Like"} ${noun}`}
      >
        <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
        <span className="text-xs">{likes}</span>
      </Button>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1"
            disabled
            aria-label={`Sign in to like this ${noun}`}
          >
            <Heart className="h-4 w-4" />
            <span className="text-xs">{likes}</span>
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <p>Sign in to like this {noun}</p>
      </TooltipContent>
    </Tooltip>
  );
};

interface EditFormProps {
  kind: Kind;
  noun: string;
  text: string;
  isPending: boolean;
  onSave: (text: string) => void;
  onCancel: () => void;
}

export const EditForm = ({
  kind,
  noun,
  text,
  isPending,
  onSave,
  onCancel,
}: EditFormProps) => {
  const [value, setValue] = useState(text);
  const isArticle = kind === "article";

  return (
    <div className="space-y-2">
      <CommentInput
        value={value}
        onChange={setValue}
        label={`Edit ${noun}`}
        focused
        className={isArticle ? "min-h-20" : "min-h-25"}
      >
        <div className="flex gap-2">
          <Button
            variant={isArticle ? "outline" : "ghost"}
            size="sm"
            onClick={onCancel}
            disabled={!isArticle && isPending}
          >
            <X className={cn("mr-1", isArticle ? "h-3 w-3" : "h-4 w-4")} />
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => onSave(value.trim())}
            disabled={isPending || !value.trim()}
          >
            {isPending ? "Saving…" : "Save"}
          </Button>
        </div>
      </CommentInput>
    </div>
  );
};

export interface CommentToDelete {
  id: number;
  repliesCount: number;
}

interface DeleteDialogProps {
  kind: Kind;
  /** Open while set */
  comment: CommentToDelete | null;
  onClose: () => void;
  onConfirm: (commentId: number) => void;
}

export const DeleteDialog = ({
  kind,
  comment,
  onClose,
  onConfirm,
}: DeleteDialogProps) => (
  <AlertDialog
    open={comment !== null}
    onOpenChange={(open) => !open && onClose()}
  >
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>
          {kind === "article" ? "Delete Comment?" : "Delete Comment"}
        </AlertDialogTitle>
        <AlertDialogDescription>
          {!!comment?.repliesCount &&
            `This also deletes ${countLabel(comment.repliesCount)} to it, including other people's. `}
          {kind === "article"
            ? "This action cannot be undone. This will permanently delete your comment."
            : "Are you sure you want to delete this comment? This action cannot be undone."}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction
          onClick={() => comment && onConfirm(comment.id)}
          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          Delete
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
