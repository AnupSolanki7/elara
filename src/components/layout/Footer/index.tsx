import Link from "next/link";
import "./Footer.scss";

const footerLinks = {
  Shop: [
    { label: "All Products", href: "/products" },
    { label: "Clothing", href: "/products?category=clothing" },
    { label: "Accessories", href: "/products?category=accessories" },
    { label: "Footwear", href: "/products?category=footwear" },
    { label: "Home", href: "/products?category=home" },
  ],
  Help: [
    { label: "Sizing Guide", href: "#" },
    { label: "Shipping Info", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="top">
        <div className="brand">
          <Link href="/" className="logo">
            Elara<span>.</span>
          </Link>
          <p className="tagline">
            Curated fashion and lifestyle essentials for the considered shopper.
          </p>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="col">
            <p className="colTitle">{title}</p>
            <nav className="colLinks">
              {links.map((link) => (
                <Link key={link.label} href={link.href} className="colLink">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="bottom">
        <p className="copyright">© 2025 Elara. All rights reserved.</p>
        <div className="legal">
          <Link href="#" className="legalLink">Privacy</Link>
          <Link href="#" className="legalLink">Terms</Link>
          <Link href="#" className="legalLink">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
