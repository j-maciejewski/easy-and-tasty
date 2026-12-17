import type { ChangeEvent, ReactNode } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Switch,
  Textarea,
} from "@/components/ui";
import { cn } from "@/lib/utils";

import { ImageUploadField } from "../ImageUploadField";
import { FormSection } from "./FormSection";

type InputChangeHandler = (event: ChangeEvent<HTMLInputElement>) => void;

interface FieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
}

interface TextFieldProps<T extends FieldValues> extends FieldProps<T> {
  label: string;
  multiline?: boolean;
  description?: ReactNode | ((value: string) => ReactNode);
  onChange?: (
    event: ChangeEvent<HTMLInputElement>,
    onChange: InputChangeHandler,
  ) => void;
}

export const TextField = <T extends FieldValues>({
  control,
  name,
  label,
  multiline,
  description,
  onChange,
}: TextFieldProps<T>) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl>
          {multiline ? (
            <Textarea {...field} className="resize-none" />
          ) : (
            <Input
              {...field}
              onChange={
                onChange
                  ? (event) => onChange(event, field.onChange)
                  : field.onChange
              }
            />
          )}
        </FormControl>
        {description && (
          <FormDescription>
            {typeof description === "function"
              ? description(field.value)
              : description}
          </FormDescription>
        )}
        <FormMessage />
      </FormItem>
    )}
  />
);

export const PublishField = <T extends FieldValues>({
  control,
  name,
  className,
}: FieldProps<T> & { className?: string }) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem
        className={cn(
          "bg-card flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm",
          className,
        )}
      >
        <FormLabel>Publish</FormLabel>
        <FormControl>
          <Switch
            checked={field.value}
            onCheckedChange={field.onChange}
            className="data-[state=checked]:bg-success data-[state=unchecked]:bg-muted-foreground/35"
          />
        </FormControl>
      </FormItem>
    )}
  />
);

export const ImageField = <T extends FieldValues>({
  control,
  name,
  alt,
}: FieldProps<T> & { alt: string }) => (
  <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel>Image</FormLabel>
        <FormControl>
          <ImageUploadField
            value={field.value}
            onChange={field.onChange}
            alt={alt}
            inputId={`${alt}-image-input`}
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

export const PublishMediaSections = <T extends FieldValues>({
  control,
  alt,
  publishClassName,
}: {
  control: Control<T>;
  alt: string;
  publishClassName?: string;
}) => (
  <>
    <FormSection title="Publishing">
      <PublishField
        control={control}
        name={"published" as FieldPath<T>}
        className={publishClassName}
      />
    </FormSection>
    <FormSection title="Media">
      <ImageField control={control} name={"image" as FieldPath<T>} alt={alt} />
    </FormSection>
  </>
);
