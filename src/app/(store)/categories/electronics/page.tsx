
import Link from "next/link";

export default function ElectronicsPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-orange-600 font-semibold">CATEGORIES</p>

        <h1 className="mt-3 text-4xl font-bold">
          Electronics
        </h1>

        <p className="mt-4 text-gray-600">
          Explore electronic gadgets and devices.
        </p>

        <Link
          href="/categories/electronics/mobile"
          className="mt-8 inline-block rounded-xl bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">Mobile Phones</h2>
          <p className="mt-2 text-gray-500">
            Explore our mobile phone category.
          </p>
        </Link>
      </div>
    </main>
  );
}
