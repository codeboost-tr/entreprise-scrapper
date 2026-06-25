import { z } from "zod";

export const polarCheckoutSchema = z.object({
  productId: z.enum(["starter", "pro", "business"]),
});

export type PolarCheckout = z.infer<typeof polarCheckoutSchema>;

// Schema preparatoire pour les webhooks Polar — la route consommatrice
// n'est pas encore branchee dans le serveur. Affiner les champs
// "data" quand l'integration sera implementee.
export const polarWebhookSchema = z
  .object({
    type: z.string().min(1),
    data: z
      .object({
        id: z.string().optional(),
        customer_id: z.string().optional(),
        product_id: z.string().optional(),
        metadata: z.record(z.string(), z.any()).optional(),
      })
      .passthrough(),
  })
  .strict();

export type PolarWebhook = z.infer<typeof polarWebhookSchema>;
