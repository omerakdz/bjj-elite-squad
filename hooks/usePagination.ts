import { useState, useRef } from "react";

interface UsePaginationOptions {
  itemsPerPage: number;
}

export function usePagination<T>({ itemsPerPage }: UsePaginationOptions) {
  const [currentPage, setCurrentPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const getTotalPages = (items: T[]) => Math.ceil(items.length / itemsPerPage);

  const getPaginatedItems = (items: T[]) =>
    items.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (gridRef.current) {
      const yOffset = -100;
      const y =
        gridRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const resetPage = () => setCurrentPage(0);

  return {
    currentPage,
    gridRef,
    getTotalPages,
    getPaginatedItems,
    handlePageChange,
    resetPage,
  };
}
