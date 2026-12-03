
import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-7xl px-6 py-4">
  <Navigation />
</div>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold">Product Categories</h1>

        <p className="mt-4 text-gray-600">
          Browse products by category.
        </p>

        <Link
          href="/categories/electronics"
          className="mt-8 inline-block rounded-xl bg-white p-6 shadow-sm hover:shadow-md"
        >
          <h2 className="text-xl font-semibold">Electronics</h2>
          <p className="mt-2 text-gray-500">
            Explore our electronics collection.
          </p>
        </Link>
      </div>
    </main>
  );
}
