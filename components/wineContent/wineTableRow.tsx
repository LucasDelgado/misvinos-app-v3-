/* eslint-disable @next/next/no-img-element */
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "../ui/badge";
import { Wine } from "@/types/wine";
import { useState } from "react";
import { slugify } from "@/lib/utils";

export const WineTableRow = ({ wine }: { wine: Wine }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleWineClick = (wineId: number) => {
    setIsLoading(true);
    const wineName = slugify(wine.name);
    router.push(`/dashboard/wine/${wineId}-${wineName}`);
  };

  return (
    <tr
      className={`hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer ${
        isLoading ? "opacity-40" : ""
      }`}
      onClick={() => handleWineClick(wine.id)}
    >
      <td className="py-4 px-4 hidden md:table-cell sticky left-0 bg-white dark:bg-gray-800 min-w-[100px]">
        <div className="flex items-center justify-center">
          {wine.image?.signedUrl ? (
            <img
              src={wine.image.signedUrl}
              alt={wine.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
          ) : null}
        </div>
      </td>
      <td className="py-4 px-4 min-w-[150px]">
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 dark:border-purple-400" />
            </div>
          )}
          <p className="font-medium text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
            {wine.name}
          </p>
        </div>
      </td>
      <td className="py-4 px-4 min-w-[150px]">
        <div className="flex flex-wrap gap-2">
          {wine.grapes.map((grape) => (
            <Badge
              key={grape}
              variant="secondary"
              className="text-sm py-1 px-2"
            >
              {grape}
            </Badge>
          ))}
        </div>
      </td>
      <td className="py-4 px-4 min-w-[250px]">
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 sm:line-clamp-2 line-clamp-3">
          {wine.description}
        </p>
      </td>
      <td className="py-4 px-4 sticky right-0 bg-white dark:bg-gray-800">
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400 relative -top-[2px]" />
          <span className="text-lg text-gray-600 dark:text-gray-200 ml-2">
            {wine.rating}
            <span className="text-[11px] text-gray-400 dark:text-gray-400 text-bottom relative left-[2px]">
              /10
            </span>
          </span>
        </div>
      </td>
      <td className="py-4 px-4 text-gray-600 dark:text-gray-400 text-sm hidden md:table-cell">
        {new Date(wine.date_added).toLocaleDateString("es-ES")}
      </td>
    </tr>
  );
};
