"use client";

import './globals.css';
import { useRouter } from 'next/navigation';

export default function NotFound() {
    const router = useRouter();

    const handleGoHome = () => {
        router.replace('/');
    };

    return (
        <html lang="en">
            <head>
                <meta name="robots" content="noindex, follow" />
                <title>404 - Page Not Found | ConvertAllNow</title>
            </head>
            <body>
                <main className="min-h-screen flex flex-col items-center justify-center bg-white p-4 dark:bg-gray-900 transition-colors duration-300">
                    <div className="max-w-md w-full space-y-8 text-center">
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-gray-100">
                                404
                            </h1>
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-200">
                                Page Not Found
                            </h2>
                            <p className="md:text-lg text-sm text-gray-500 dark:text-gray-400">
                                Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
                            </p>
                        </div>

                        <div className="pt-4">
                            <button
                                type="button"
                                onClick={handleGoHome}
                                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                            >
                                Return to Home
                            </button>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
