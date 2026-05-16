"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Heart, Menu, X, Search } from "lucide-react";
import { useAppSelector, selectCartCount, selectWishlistIds } from "@/redux/hooks";
import "./Navbar.scss";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/products?category=clothing", label: "Clothing" },
  { href: "/products?category=accessories", label: "Accessories" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistIds = useAppSelector(selectWishlistIds);

  return (
    <header className="navbar">
      <div className="inner">
        <Link href="/" className="logo">
          Elara<span>.</span>
        </Link>

        <nav className="nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`navLink ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="actions">
          <Link href="/products" className="iconBtn" aria-label="Search">
            <Search size={18} />
          </Link>

          <Link href="/products" className="iconBtn" aria-label="Wishlist">
            <Heart size={18} />
            {wishlistIds.length > 0 && (
              <span className="badge">{wishlistIds.length}</span>
            )}
          </Link>

          <Link href="/cart" className="iconBtn" aria-label="Cart">
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          <button
            className="mobileMenuBtn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobileMenu">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobileLink"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
