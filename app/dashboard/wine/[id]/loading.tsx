"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Imagen del vino skeleton */}
          <div className="space-y-6">
            <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg">
              <Skeleton className="w-full h-full" />
            </div>
          </div>

          {/* Información del vino skeleton */}
          <div className="space-y-6">
            {/* Título y badges skeleton */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-8 w-64" /> {/* Nombre */}
                  <Skeleton className="h-6 w-48" /> {/* Bodega */}
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />{" "}
                {/* Badge tipo */}
              </div>

              {/* Puntuación skeleton */}
              <div className="flex items-center space-x-2">
                <Skeleton className="h-6 w-24" />
              </div>
            </div>

            {/* Cepas skeleton */}
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">
                  <Skeleton className="h-4 w-16" />
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
              </CardContent>
            </Card>

            {/* Información básica skeleton */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
              <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">
                    <Skeleton className="h-4 w-16" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <Skeleton className="h-6 w-32" />
                </CardContent>
              </Card>

              <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">
                    <Skeleton className="h-4 w-16" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <Skeleton className="h-6 w-32" />
                </CardContent>
              </Card>
            </div>

            {/* Audio skeleton */}
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-sm font-medium">
                  <Skeleton className="h-4 w-16" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-12 w-full rounded-lg" />
              </CardContent>
            </Card>

            {/* Descripción skeleton */}
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-sm font-medium">
                  <Skeleton className="h-4 w-24" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[90%]" />
                  <Skeleton className="h-4 w-[95%]" />
                </div>
              </CardContent>
            </Card>

            {/* Fecha skeleton */}
            <div className="flex flex-row-reverse">
              <Skeleton className="h-4 w-48" />
            </div>

            {/* Botones skeleton */}
            <div className="flex space-x-3">
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="h-10 flex-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
