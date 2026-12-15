import { useEffect, useState } from "react";
import { Input, Select, theme } from "antd";
import { MdSearch } from "react-icons/md";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_SORT_OPTIONS,
} from "../constants/productConstants";
import { useDebounce } from "../../../shared/hooks/useDebounce";

const CATEGORIES = PRODUCT_CATEGORIES;
const SORT_OPTIONS = PRODUCT_SORT_OPTIONS;

const STOCK_OPTIONS = [
  { label: "All stock", value: "" },
  { label: "In Stock", value: "inStock" },
  { label: "Low Stock", value: "lowStock" },
  { label: "Dead Stock", value: "deadStock" },
];

function SellerProductFilters({ filters, onChange }) {
  const { token } = theme.useToken();
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    const search = debouncedSearch.trim();
    if (search !== filters.search) {
      onChange({ search });
    }
  }, [debouncedSearch, filters.search, onChange]);

  const controlStyle = {
    height: 40,
    borderColor: token.colorBorder,
    color: token.colorText,
  };

  return (
    <div className="mb-1 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <label className="sr-only" htmlFor="seller-product-search">
        Search products
      </label>
      <Input
        id="seller-product-search"
        allowClear
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
        placeholder="Search products..."
        prefix={<MdSearch className="text-lg" />}
        className="filter-control h-10 w-full min-w-0"
        style={controlStyle}
      />

      <label className="sr-only" htmlFor="seller-product-category">
        Filter by category
      </label>
      <Select
        id="seller-product-category"
        aria-label="Filter by category"
        value={filters.category || undefined}
        onChange={(category) => onChange({ category: category || "" })}
        placeholder="All categories"
        allowClear
        options={CATEGORIES.map((category) => ({
          label: category,
          value: category,
        }))}
        className="filter-control h-10 w-full min-w-0"
        style={controlStyle}
      />

      <label className="sr-only" htmlFor="seller-product-sort">
        Sort products
      </label>
      <Select
        id="seller-product-sort"
        aria-label="Sort products"
        value={filters.sortBy}
        onChange={(sortBy) => onChange({ sortBy })}
        options={SORT_OPTIONS}
        className="filter-control h-10 w-full min-w-0"
        style={controlStyle}
      />

      <label className="sr-only" htmlFor="seller-product-stock">
        Filter by stock status
      </label>
      <Select
        id="seller-product-stock"
        aria-label="Filter by stock status"
        value={filters.stockStatus || undefined}
        onChange={(stockStatus) => onChange({ stockStatus: stockStatus || "" })}
        placeholder="All stock"
        allowClear
        options={STOCK_OPTIONS}
        className="filter-control h-10 w-full min-w-0"
        style={controlStyle}
      />
    </div>
  );
}

export default SellerProductFilters;
