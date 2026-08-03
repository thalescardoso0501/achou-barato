"use client";

import { useFieldArray, type Control, type UseFormRegister } from "react-hook-form";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ProductFormValues } from "@/lib/validations/product";

export function SpecsField({
  control,
  register,
}: {
  control: Control<ProductFormValues>;
  register: UseFormRegister<ProductFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({ control, name: "specifications" });

  return (
    <div className="space-y-2">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center gap-2">
          <Input placeholder="Atributo (ex: Material)" {...register(`specifications.${index}.key`)} />
          <Input placeholder="Valor (ex: Aço inox)" {...register(`specifications.${index}.value`)} />
          <button
            type="button"
            onClick={() => remove(index)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-red-soft hover:text-red"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      <Button type="button" variant="subtle" size="sm" onClick={() => append({ key: "", value: "" })}>
        <Plus className="h-3.5 w-3.5" /> Adicionar especificação
      </Button>
    </div>
  );
}
