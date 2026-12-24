// Cursor typechecks this folder as ordinary TypeScript. These declarations
// cover the Deno globals that Supabase Edge Functions actually provide.
declare const Deno: {
  env: {
    get(name: string): string | undefined;
  };
  serve(handler: (request: Request) => Response | Promise<Response>): void;
};
