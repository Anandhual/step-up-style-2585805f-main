import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { totalItems, setIsOpen } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="/" className="font-display text-2xl font-bold tracking-tight text-foreground">
          Solé
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors">
            Home
          </a>
          <a href="#products" className="text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors">
            Shop
          </a>
          <button
            onClick={() => setIsOpen(true)}
            className="text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Cart
          </button>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="relative p-2 text-foreground hover:text-primary transition-colors"
        >
          <ShoppingBag className="w-5 h-5" />
          <AnimatePresence>
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-body font-semibold"
              >
                {totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
