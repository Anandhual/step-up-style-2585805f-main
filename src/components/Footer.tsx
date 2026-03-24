const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-card-foreground mb-3">Solé</h3>
            <p className="font-body text-sm text-muted-foreground max-w-xs">
              Premium shoes and sandals for those who value comfort and style.
            </p>
          </div>
          <div>
            <h4 className="font-body font-semibold text-card-foreground mb-3">Shop</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li><a href="#shoes" className="hover:text-foreground transition-colors">Shoes</a></li>
              <li><a href="#sandals" className="hover:text-foreground transition-colors">Sandals</a></li>
              <li><a href="#new" className="hover:text-foreground transition-colors">New Arrivals</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-body font-semibold text-card-foreground mb-3">Help</h4>
            <ul className="space-y-2 font-body text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Solé. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
