const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#home" className="font-display text-lg text-foreground">
            VeriFact
          </a>
          <p className="text-sm text-muted-foreground">
            © {currentYear} VeriFact
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
