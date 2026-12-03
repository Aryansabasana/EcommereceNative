import Link from "next/link";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6 text-[#242424]">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">

                <p className="font-semibold tracking-widest text-orange-600">
                    NOVA STORE
                </p>

                <h1 className="mt-4 text-3xl font-bold">
                    Login Required
                </h1>

                <p className="mt-4 text-gray-600">
                    Please log in to access your dashboard.
                </p>

                <p className="mt-3 text-sm text-gray-400">
                    Authentication will be implemented later.
                </p>

                <Link
                    href="/"
                    className="mt-8 inline-block rounded-full bg-[#242424] px-6 py-3 font-semibold text-white hover:bg-orange-600"
                >
                    Back to Home
                </Link>

            </div>
        </main>
    );
}