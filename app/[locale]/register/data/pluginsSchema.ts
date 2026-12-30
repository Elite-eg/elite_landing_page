import { z } from "zod";

/** Error messages are keys in the "validation" namespace. */
export const pluginsSchema = z.object({
  plugins: z.array(z.string()).min(1, "pluginsRequired"),
});

export type PluginsValues = z.infer<typeof pluginsSchema>;
