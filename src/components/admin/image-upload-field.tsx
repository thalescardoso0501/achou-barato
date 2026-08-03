"use client";

import { useState, useRef } from "react";
import { useFieldArray, type Control, type UseFormRegister } from "react-hook-form";
import { X, Upload, Loader2, ImagePlus } from "lucide-react";
import type { ProductFormValues } from "@/lib/validations/product";

export function ImageUploadField({
  control,
  register,
}: {
  control: Control<ProductFormValues>;
  register: UseFormRegister<ProductFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({ control, name: "images" });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError(null);

    for (const file of Array.from(fileList)) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) {
          setError(data.error ?? `Não foi possível enviar "${file.name}".`);
          continue;
        }
        append({ value: data.url });
      } catch {
        setError(`Não foi possível enviar "${file.name}". Verifique sua conexão.`);
      }
    }

    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      {error && (
        <p className="mb-3 rounded-lg border border-red/30 bg-red-soft px-3 py-2 text-[12px] text-red">{error}</p>
      )}

      {fields.length > 0 && (
        <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {fields.map((field, index) => {
            const url = (field as { value: string }).value;
            return (
              <div key={field.id} className="group relative aspect-square overflow-hidden rounded-lg border border-line bg-canvas">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" className="h-full w-full object-cover" />
                <input type="hidden" {...register(`images.${index}.value`)} />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
                {index === 0 && (
                  <span className="absolute bottom-1 left-1 rounded bg-ink-900/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    Capa
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-line-strong bg-canvas px-4 py-6 text-[13px] text-ink-600 transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-strong">
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" /> Clique para enviar imagens (JPG, PNG, WEBP — até 5MB cada)
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          multiple
          className="hidden"
          disabled={uploading}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>
      {fields.length === 0 && !uploading && (
        <p className="mt-2 flex items-center gap-1 text-[12px] text-ink-400">
          <ImagePlus className="h-3.5 w-3.5" /> A primeira imagem enviada vira a capa do produto.
        </p>
      )}
    </div>
  );
}
