import { useState, useMemo } from 'react';

const usePagination = ({ totalItems, itemsPerPage = 10, initialPage = 1 }) => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginationRange = useMemo(() => {
    const range = [];
    const delta = 2;
    const left = currentPage - delta;
    const right = currentPage + delta + 1;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= left && i < right)) {
        range.push(i);
      }
    }

    const withEllipsis = [];
    let prev;
    for (const i of range) {
      if (prev) {
        if (i - prev === 2) {
          withEllipsis.push(prev + 1);
        } else if (i - prev !== 1) {
          withEllipsis.push('...');
        }
      }
      withEllipsis.push(i);
      prev = i;
    }

    return withEllipsis;
  }, [currentPage, totalPages]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  const offset = (currentPage - 1) * itemsPerPage;

  return {
    currentPage,
    totalPages,
    paginationRange,
    goToPage,
    nextPage,
    prevPage,
    offset,
    itemsPerPage,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1,
  };
};

export default usePagination;
