export function getPageNumbers(currentPage, totalPages) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 2) {
      const lastPage = pages.at(-1);

      if (pages.length > 0 && i - lastPage > 1) {
        pages.push("...");
      }

      pages.push(i);
    }
  }

  return pages;
}
