import React from "react";

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-[#e9e8e6] rounded-2xl overflow-hidden p-4 space-y-4 animate-pulse shadow-xs"
        >
          <div className="aspect-square bg-gray-200/80 rounded-xl w-full" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200/80 rounded w-3/4" />
            <div className="h-3 bg-gray-200/60 rounded w-1/2" />
          </div>
          <div className="flex items-center justify-between pt-2">
            <div className="h-5 bg-gray-200/80 rounded w-1/3" />
            <div className="h-8 bg-gray-200/80 rounded-lg w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white border border-[#e9e8e6] rounded-2xl p-6 sm:p-10 animate-pulse shadow-xs">
      <div className="lg:col-span-6 space-y-4">
        <div className="aspect-square bg-gray-200/80 rounded-xl w-full" />
        <div className="flex space-x-3">
          <div className="w-20 h-20 bg-gray-200/60 rounded-lg" />
          <div className="w-20 h-20 bg-gray-200/60 rounded-lg" />
          <div className="w-20 h-20 bg-gray-200/60 rounded-lg" />
        </div>
      </div>
      <div className="lg:col-span-6 space-y-6">
        <div className="h-4 bg-gray-200/60 rounded w-1/4" />
        <div className="h-8 bg-gray-200/80 rounded w-3/4" />
        <div className="h-6 bg-gray-200/80 rounded w-1/3" />
        <div className="h-20 bg-gray-200/60 rounded w-full" />
        <div className="h-12 bg-gray-200/80 rounded-lg w-full" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="border border-[#e9e8e6] rounded-xl overflow-hidden bg-white animate-pulse">
      <div className="h-10 bg-gray-100 border-b border-[#e9e8e6]" />
      <div className="divide-y divide-[#e9e8e6]">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 w-1/3">
              <div className="w-10 h-10 bg-gray-200/80 rounded-lg shrink-0" />
              <div className="h-4 bg-gray-200/80 rounded w-full" />
            </div>
            <div className="h-4 bg-gray-200/60 rounded w-1/6" />
            <div className="h-4 bg-gray-200/60 rounded w-1/6" />
            <div className="h-6 bg-gray-200/80 rounded-full w-1/6" />
          </div>
        ))}
      </div>
    </div>
  );
}
