import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.string().trim().email("Introduce un email válido."),
  fullName: z.string().trim().min(2, "Introduce tu nombre completo."),
  address: z.string().trim().min(5, "Introduce tu dirección."),
  city: z.string().trim().min(2, "Introduce tu ciudad."),
  postalCode: z
    .string()
    .trim()
    .min(3, "Introduce un código postal válido.")
    .max(10, "Introduce un código postal válido."),
  country: z.string().trim().min(2, "Introduce tu país."),
  phone: z.string().trim().optional().or(z.literal("")),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
export type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>;
