import ProductSidebar from "@/components/ProductSidebar";

export default function ProductsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#faf9f6] text-[#242424]">

            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:px-12">

                {/* Shared Product Sidebar */}
                <div className="w-full shrink-0 md:w-64">
                    <ProductSidebar />
                </div>

                {/* Product Page Content */}
                <section className="min-w-0 flex-1">
                    {children}
                </section>

            </div>

        </div>
    );
}