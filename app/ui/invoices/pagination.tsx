'use client';

import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { generatePagination } from '@/app/lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams as any);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  // generatePagination is expected to return an array like: [1, 2, '...', 10]
  const pages: Array<number | string> = generatePagination
    ? (generatePagination as any)(totalPages, currentPage)
    : Array.from({ length: totalPages }, (_, i) => i + 1);

  const prevPage = Math.max(1, currentPage - 1);
  const nextPage = Math.min(totalPages, currentPage + 1);

  return (
    <nav className="inline-flex items-center gap-2" aria-label="Pagination">
      {/* Prev button */}
      <Link
        href={createPageURL(prevPage)}
        aria-label="Previous page"
        className={clsx(
          'inline-flex h-10 w-10 items-center justify-center rounded-md border p-2 transition',
          {
            'pointer-events-none opacity-50': currentPage <= 1,
            'hover:shadow-md': currentPage > 1,
          }
        )}
      >
        <ArrowLeftIcon className="h-4 w-4" />
      </Link>

      {/* Page numbers */}
      <div className="inline-flex items-center gap-1">
        {pages.map((p, idx) => {
          if (typeof p === 'string') {
            return (
              <span key={`sep-${idx}`} className="inline-flex h-10 items-center justify-center px-3">
                {p}
              </span>
            );
          }

          const pageNumber = Number(p);
          const isActive = pageNumber === currentPage;

          return (
            <Link
              key={pageNumber}
              href={createPageURL(pageNumber)}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'inline-flex h-10 min-w-[40px] items-center justify-center rounded-md border px-3 text-sm transition',
                {
                  'bg-primary-600 text-white shadow-md': isActive,
                  'hover:shadow-sm': !isActive,
                }
              )}
            >
              {pageNumber}
            </Link>
          );
        })}
      </div>

      {/* Next button */}
      <Link
        href={createPageURL(nextPage)}
        aria-label="Next page"
        className={clsx(
          'inline-flex h-10 w-10 items-center justify-center rounded-md border p-2 transition',
          {
            'pointer-events-none opacity-50': currentPage >= totalPages,
            'hover:shadow-md': currentPage < totalPages,
          }
        )}
      >
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </nav>
  );
}
