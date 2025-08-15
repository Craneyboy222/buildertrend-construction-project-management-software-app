import React from 'react';
import { Button } from '@mui/material';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul
      className={classNames('pagination-container', className)}
      aria-label="Pagination"
    >
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === 1
        })}
      >
        <Button onClick={onPrevious} disabled={currentPage === 1}>
          &laquo;
        </Button>
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return (
            <li key={index} className="pagination-item dots">
              &#8230;
            </li>
          );
        }

        return (
          <li
            key={index}
            className={classNames('pagination-item', {
              selected: pageNumber === currentPage
            })}
          >
            <Button onClick={() => onPageChange(pageNumber)}>{pageNumber}</Button>
          </li>
        );
      })}
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === lastPage
        })}
      >
        <Button onClick={onNext} disabled={currentPage === lastPage}>
          &raquo;
        </Button>
      </li>
    </ul>
  );
};

export default Pagination;
