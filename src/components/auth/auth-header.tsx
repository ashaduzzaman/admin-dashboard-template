import { Logo } from "@/components/layout/logo";

export function AuthHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="flex flex-col items-center gap-2 text-center">
      <Logo className="mb-2" />
      <h1 className="text-2xl font-extrabold text-balance">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </header>
  );
}
