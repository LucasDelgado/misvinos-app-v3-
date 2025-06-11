/* eslint-disable @next/next/no-img-element */
import { Calendar, MapPin, Star } from "lucide-react";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Wine } from "@/types/wine";
import { useState } from "react";
import { slugify } from "@/lib/utils";
import { Logo } from "@/lib/svg";

export const WineCard = ({ wine }: { wine: Wine }) => {
  const wineName = slugify(wine.name);
  const [isLoading, setIsLoading] = useState(false);
  return (
    <Link
      href={`/dashboard/wine/${wine.id}-${wineName}`}
      key={wine.id}
      onClick={() => {
        setIsLoading(true);
      }}
      className="relative"
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 dark:border-purple-400" />
        </div>
      )}
      <Card
        className={`overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:scale-[1.02] dark:bg-gray-800 dark:border-gray-700 ${
          isLoading ? "opacity-40" : ""
        }`}
      >
        <div className="h-80 relative bg-gray-100 dark:bg-gray-700 overflow-hidden flex items-center justify-center p-4">
          {wine.image?.signedUrl ? (
            <img
              src={wine.image.signedUrl}
              alt={wine.name}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-20 h-20 flex items-center justify-center border border-[#9333ea] rounded-full">
                <Logo height={40} width={40} fill={"#b974f7"} />
              </div>
            </div>
          )}
        </div>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-2">
                {wine.name}
              </CardTitle>
              <CardDescription className="flex items-center mt-1 dark:text-gray-400">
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
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {wine.region ? (
              <div>
                <MapPin className="h-3 w-3 mr-1" />
                {wine.region}
              </div>
            ) : null}

            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400 relative -top-[2px]" />
              <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                {wine.rating}
                <span className="text-[11px] text-gray-400 dark:text-gray-500 text-bottom relative left-[2px]">
                  /10
                </span>
              </span>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {wine.description}
            </p>

            <div className="flex items-center text-xs text-gray-500 dark:text-gray-500">
              <Calendar className="h-3 w-3 mr-1" />
              Agregado el{" "}
              {new Date(wine.date_added).toLocaleDateString("es-ES")}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
