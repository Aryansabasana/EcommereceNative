"use client";

import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";

export default function ContactPage() {
    const router = useRouter();

    function handleContact() {
        alert("Message submitted successfully!");
        router.push("/");
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] px-8 py-16 text-[#242424]">
            <div className="mx-auto max-w-4xl">
                <Navigation />

                <h1 className="mt-8 text-4xl font-bold">
                    Contact Us
                </h1>

                <p className="mt-4 text-gray-600">
                    Have questions? We would love to hear from you.
                </p>

                <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
                    <p>Email: support@nova.com</p>

                    <p className="mt-3">
                        Store: NOVA E-commerce
                    </p>

                    <button
                        onClick={handleContact}
                        className="mt-6 cursor-pointer rounded-full bg-[#242424] px-6 py-3 font-semibold text-white hover:bg-orange-600"
                    >
                        Submit Message
                    </button>
                </div>
            </div>
        </main>
    );
}