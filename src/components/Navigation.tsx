"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "Contact", href: "/contact" },
];

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-wrap items-center gap-3">
            {links.map((link) => {
                const active =
                    link.href === "/"
                        ? pathname === "/"
                        : pathname === link.href ||
                          pathname.startsWith(`${link.href}/`);

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            active
                                ? "bg-[#242424] text-white"
                                : "text-gray-600 hover:bg-orange-100 hover:text-orange-700"
                        }`}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
}