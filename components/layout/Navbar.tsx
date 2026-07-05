import Logo from "../ui/Logo";
import Container from "../ui/Container";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <Logo />

          <div className="flex gap-8 text-sm font-medium">
            <a href="#">Home</a>
            <a href="#">Articles</a>
            <a href="#">Categories</a>
            <a href="#">About</a>
          </div>
        </nav>
      </Container>
    </header>
  );
}