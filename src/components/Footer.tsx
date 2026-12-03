import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#242424] text-white">
            <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

                    {/* Store Information */}
                    <div>
                        <h2 className="mb-4 text-2xl font-bold tracking-[0.2em]">
                            NOVA
                        </h2>

                        <p className="text-sm leading-relaxed text-gray-400">
                            Discover quality products, modern essentials,
                            and a better shopping experience with NOVA.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-gray-400">
                            <Link href="/" className="hover:text-white">
                                Home
                            </Link>

                            <Link href="/products" className="hover:text-white">
                                Products
                            </Link>

                            <Link href="/categories" className="hover:text-white">
                                Categories
                            </Link>
                        </div>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">
                            Customer Support
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-gray-400">
                            <Link href="/contact" className="hover:text-white">
                                Contact Us
                            </Link>

                            <Link href="/terms" className="hover:text-white">
                                Terms & Conditions
                            </Link>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} NOVA Store.
                    All rights reserved.
                </div>

            </div>
        </footer>
    );
}