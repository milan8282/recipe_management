import { ChefHat } from "lucide-react";

export default function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-200">
          <ChefHat size={30} />
        </div>
        <p className="text-sm font-semibold text-gray-500">
          Preparing something delicious...
        </p>
      </div>
    </div>
  );
}