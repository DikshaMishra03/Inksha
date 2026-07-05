import Logo from "@/components/ui/Logo";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <Logo />

      <p className="text-gray-500 text-lg">
        Thoughts in Ink.
      </p>
    </main>
  );
}