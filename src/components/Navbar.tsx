import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function Navbar() {
    return (
        <header className="border-b border-gray-200 bg-[#faf9f6]">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12">

                {/* Store Logo and Name */}
                <Link href="/" className="flex items-center gap-3">
                    <Image
                        src="/images/logo.png"
                        alt="NOVA Store Logo"
                        width={45}
                        height={45}
                        priority
                    />

                    <span className="text-2xl font-bold tracking-[0.2em] text-[#242424]">
                        NOVA
                    </span>
                </Link>

                {/* Navigation Links */}
                <Navigation />

            </div>
        </header>
    );
}