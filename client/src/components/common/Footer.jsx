import { ChefHat } from "lucide-react";
import { APP_NAME } from "../../utils/constants";

export default function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white">
            <ChefHat size={20} />
          </div>
          <span className="font-serif text-xl font-bold">{APP_NAME}</span>
        </div>

        <p className="text-sm text-gray-500">
          Premium recipe management experience.
        </p>
      </div>
    </footer>
  );
}