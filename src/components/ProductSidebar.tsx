import Link from "next/link";

export default function ProductSidebar() {
    return (
        <aside className="w-full rounded-xl border border-gray-200 bg-white p-6 text-[#242424]">

            <h2 className="mb-6 text-xl font-bold">
                Browse Products
            </h2>

            {/* Categories */}
            <div className="mb-6">
                <h3 className="mb-3 font-semibold">
                    Categories
                </h3>

                <div className="flex flex-col gap-3 text-sm text-gray-600">
                    <Link href="/products" className="hover:text-black">
                        All Products
                    </Link>

                    <Link href="/products?search=electronics" className="hover:text-black">
                        Electronics
                    </Link>

                    <Link href="/products?search=fashion" className="hover:text-black">
                        Fashion
                    </Link>

                    <Link href="/products?search=accessories" className="hover:text-black">
                        Accessories
                    </Link>
                </div>
            </div>

            <hr className="my-5 border-gray-200" />

            {/* Subcategories */}
            <div className="mb-6">
                <h3 className="mb-3 font-semibold">
                    Subcategories
                </h3>

                <div className="flex flex-col gap-3 text-sm text-gray-600">
                    <Link href="/products?search=mobile" className="hover:text-black">
                        Mobile Phones
                    </Link>

                    <Link href="/products?search=laptop" className="hover:text-black">
                        Laptops
                    </Link>

                    <Link href="/products?search=headphones" className="hover:text-black">
                        Headphones
                    </Link>
                </div>
            </div>

            <hr className="my-5 border-gray-200" />

            {/* Brands */}
            <div className="mb-6">
                <h3 className="mb-3 font-semibold">
                    Brands
                </h3>

                <div className="flex flex-col gap-3 text-sm text-gray-600">
                    <Link href="/products?search=apple" className="hover:text-black">
                        Apple
                    </Link>

                    <Link href="/products?search=samsung" className="hover:text-black">
                        Samsung
                    </Link>

                    <Link href="/products?search=sony" className="hover:text-black">
                        Sony
                    </Link>
                </div>
            </div>

            <hr className="my-5 border-gray-200" />

            {/* Sorting */}
            <div>
                <h3 className="mb-3 font-semibold">
                    Sort By
                </h3>

                <div className="flex flex-col gap-3 text-sm text-gray-600">
                    <Link href="/products?sort=price-asc" className="hover:text-black">
                        Price: Low to High
                    </Link>

                    <Link href="/products?sort=price-desc" className="hover:text-black">
                        Price: High to Low
                    </Link>
                </div>
            </div>

        </aside>
    );
}