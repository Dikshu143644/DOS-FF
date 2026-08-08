"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

const emailSchema = z.object({
  email: z.string().email("Enter a valid email address")
});

type EmailFormValues = z.infer<typeof emailSchema>;

export function EmailLoginForm() {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" }
  });

  return (
    <form
      className="grid gap-3"
      noValidate
      onSubmit={handleSubmit(async () => {
        await new Promise((resolve) => setTimeout(resolve, 350));
      })}
    >
      <div>
        <label className="mb-2 block text-sm font-extrabold text-textPrimary" htmlFor="email">
          Email address
        </label>
        <input
          className="min-h-12 w-full rounded-field border border-[var(--border-soft)] bg-white px-4 text-sm outline-none transition focus:border-textPrimary"
          id="email"
          placeholder="player@dosarena.gg"
          type="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="mt-2 text-sm font-bold text-danger">{errors.email.message}</p>
        ) : null}
      </div>
      <Button loading={isSubmitting} type="submit">
        Continue with Email
      </Button>
    </form>
  );
}
