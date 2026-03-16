import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-950 text-white">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-5xl font-bold mb-6 tracking-tight bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
          Multi-Cloud Infrastructure Manager
        </h1>
        <p className="mb-10 text-neutral-400 text-lg">
          Provision, manage, and automate your cloud services across AWS, GCP, and Azure with a single unified interface.
        </p>
        <Link
          href="/api/auth/signin"
          className="px-8 py-4 bg-blue-600 rounded-full font-semibold hover:bg-blue-500 transition-all shadow-lg hover:shadow-blue-500/20"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
