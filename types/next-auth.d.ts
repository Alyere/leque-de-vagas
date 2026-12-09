import "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    papel: "candidata" | "empresa";
    empresaSlug?: string | null;
  }
  interface Session {
    user: {
      id: string;
      papel: "candidata" | "empresa";
      empresaSlug: string | null;
    } & import("next-auth").DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    papel?: "candidata" | "empresa";
    empresaSlug?: string | null;
  }
}
