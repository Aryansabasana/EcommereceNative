import { redirect } from "next/navigation";

export default function DashboardPage() {
    const isLoggedIn = true;

    if(!isLoggedIn) {
        redirect("/login");
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] px-8 py-16 text-[#242424]">
            <div className="mx-auto max-w-6xl">
                <h1 className="text-4xl font-bold">
                    NOVA Dashboard
                </h1>

                <p className="mt-4 text-gray-600">
                    Welcome to your dashboard.
                </p>
            </div>
        </main>
    );
}