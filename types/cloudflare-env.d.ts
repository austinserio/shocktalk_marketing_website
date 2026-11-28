/**
 * Bindings for the Cloudflare Worker (see wrangler.jsonc).
 * Regenerate the full runtime types locally with:
 *   npx wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts
 */
interface CloudflareEnv {
  EMAIL: {
    send(message: {
      to: string | string[];
      from: string | { email: string; name?: string };
      replyTo?: string | { email: string; name?: string };
      subject: string;
      text?: string;
      html?: string;
    }): Promise<{ messageId?: string }>;
  };
  NEXTJS_ENV?: string;
}
