"use client";

import {
  useFieldArray,
  type Control,
  type FieldValues,
  type ArrayPath,
  type Path,
  type UseFormRegister,
} from "react-hook-form";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function RepeatableField<T extends FieldValues>({
  control,
  register,
  name,
  placeholder,
  addLabel,
  type = "text",
}: {
  control: Control<T>;
  register: UseFormRegister<T>;
  name: ArrayPath<T>;
  placeholder: string;
  addLabel: string;
  type?: string;
}) {
  const { fields, append, remove } = useFieldArray({ control, name });

  return (
    <div className="space-y-2">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center gap-2">
          <Input
            type={type}
            placeholder={placeholder}
            {...register(`${name}.${index}.value` as Path<T>)}
          />
          <button
            type="button"
            onClick={() => remove(index)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-red-soft hover:text-red"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="subtle"
        size="sm"
        onClick={() => append({ value: "" } as never)}
      >
        <Plus className="h-3.5 w-3.5" /> {addLabel}
      </Button>
    </div>
  );
}
