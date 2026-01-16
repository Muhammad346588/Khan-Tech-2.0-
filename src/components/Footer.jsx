import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  Instagram,
  Facebook,
} from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Security", href: "/security" },
    { label: "Roadmap", href: "/roadmap" },
    { label: "Changelog", href: "/changelog" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Partners", href: "/partners" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Help Center", href: "/help" },
    { label: "Community", href: "/community" },
    { label: "API Reference", href: "/api" },
    { label: "Status", href: "/status" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Licenses", href: "/licenses" },
    { label: "Compliance", href: "/compliance" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Top */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="sm:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="Logo" className="w-8 h-8" />
              <span className="text-xl font-bold">
                <span className="text-white">Code</span>
                <span className="text-blue-400">Flow</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-xs mb-6">
              AI-powered development platform built for modern teams. Faster
              coding. Better results.
            </p>

            <div className="flex gap-3">
              <a
                href="http://facebook.com/profile.php?id=61578573663701"
                className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://github.com/Muhammad346588"
                className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-raza-khan-99b306369/"
                className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/muhammedraza893/"
                className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="sm:col-span-3 lg:col-span-4 grid grid-cols-3 lg:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-white font-semibold mb-4">{title}</h3>
                <ul className="space-y-3">
                  {links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-white transition text-sm"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 KhanTech. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="/privacy" className="text-gray-400 hover:text-white">
              Privacy
            </a>
            <a href="/terms" className="text-gray-400 hover:text-white">
              Terms
            </a>
            <a href="/cookies" className="text-gray-400 hover:text-white">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
