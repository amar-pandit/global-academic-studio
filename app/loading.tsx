export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950">
      <div className="text-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto" />

        <h2 className="mt-6 text-2xl font-bold text-white">
          Global Academic Studio
        </h2>

        <p className="mt-2 text-gray-400">
          Loading...
        </p>
      </div>
    </div>
  );
}