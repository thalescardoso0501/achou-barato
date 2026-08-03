"use client";

import { useFieldArray, type Control, type UseFormRegister } from "react-hook-form";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { ProductFormValues } from "@/lib/validations/product";

export function FaqField({
  control,
  register,
}: {
  control: Control<ProductFormValues>;
  register: UseFormRegister<ProductFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({ control, name: "faq" });

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-line p-3">
          <div className="mb-2 flex items-center gap-2">
            <Input placeholder="Pergunta" {...register(`faq.${index}.question`)} />
            <button
              type="button"
              onClick={() => remove(index)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-red-soft hover:text-red"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <Textarea rows={2} placeholder="Resposta" {...register(`faq.${index}.answer`)} />
        </div>
      ))}
      <Button type="button" variant="subtle" size="sm" onClick={() => append({ question: "", answer: "" })}>
        <Plus className="h-3.5 w-3.5" /> Adicionar pergunta
      </Button>
    </div>
  );
}
