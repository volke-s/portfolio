
export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card text-muted-foreground">
      <div className="container flex h-16 items-center justify-center px-4 md:px-6">
        <p className="text-sm">
          &copy; {currentYear} My Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
