import { Checkbox, Tag } from "antd";
import {
  formatPrice,
  getOptimizedProductImage,
  getStockStatus,
} from "../utils/productUtils";

function SellerProductRow({
  product,
  isOpen,
  isSelected,
  isBulkDeleting,
  selectionLimitReached,
  onToggle,
  onSelectionChange,
  token,
}) {
  const stock = Number(product.stock) || 0;
  const stockStatus = getStockStatus(stock);
  const description =
    new DOMParser().parseFromString(product.description || "", "text/html")
      .body.textContent?.trim() || "No description added.";
  const detailPanelId = `seller-product-details-${product._id}`;

  return (
    <div
      role="listitem"
      className={`flex items-center gap-3 border-b px-3 py-3 transition-colors last:border-b-0 md:gap-4 md:px-5 ${
        isOpen ? "" : "hover:bg-slate-500/10"
      }`}
      style={{
        borderColor: token.colorBorder,
        background: isOpen ? token.colorPrimaryBg : undefined,
        boxShadow: isOpen ? `inset 3px 0 0 0 ${token.colorPrimary}` : undefined,
      }}
    >
      <Checkbox
        checked={isSelected}
        disabled={isBulkDeleting || (!isSelected && selectionLimitReached)}
        aria-label={`Select ${product.name} for bulk deletion`}
        onChange={(event) =>
          onSelectionChange(product._id, event.target.checked)
        }
      />

      <button
        id={`seller-product-toggle-${product._id}`}
        type="button"
        aria-label={`Show details for ${product.name}`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? detailPanelId : undefined}
        onClick={onToggle}
        className="flex min-w-0 flex-1 items-center gap-3 bg-transparent text-left outline-none md:gap-4"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-slate-600 bg-slate-700 md:h-14 md:w-14">
            {product.image?.url && (
              <img
                src={getOptimizedProductImage(product.image.url, 112)}
                alt={`${product.name} product`}
                width="56"
                height="56"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="line-clamp-1 text-[13px] font-bold capitalize text-slate-100 md:text-sm">
              {product.name}
            </span>

            <span className="line-clamp-1 text-[10px] text-slate-500 md:text-[11px]">
              {description}
            </span>

            <div className="mt-1 flex flex-wrap items-center gap-1.5 md:hidden">
              <span className="text-[10px] text-slate-400">
                {product.category}
              </span>

              <span className="text-[11px] font-bold text-slate-200">
                {formatPrice(product.price)}
              </span>

              <Tag
                className={`m-0 rounded-md border-0 px-1.5 py-0 text-[9px] font-semibold ${stockStatus.className}`}
              >
                {stockStatus.label}: {stock}
              </Tag>
              <span className="text-[10px] text-slate-400">
                Reserved: {Number(product.reservedStock ?? 0)}
              </span>
            </div>
          </div>
        </div>

        <span className="hidden w-32 truncate text-xs text-slate-400 md:block">
          {product.category}
        </span>

        <span className="hidden w-28 text-right text-[13px] font-bold text-slate-100 md:block">
          {formatPrice(product.price)}
        </span>

        <div className="hidden w-32 flex-col items-end gap-1 md:flex">
          <span className="text-sm font-bold text-slate-100">{stock}</span>
          <span className="text-[10px] text-slate-400">
            Reserved: {Number(product.reservedStock ?? 0)}
          </span>
          <Tag
            className={`m-0 rounded-md border-0 px-2 py-0.5 text-[10px] font-bold ${stockStatus.className}`}
          >
            {stockStatus.label}
          </Tag>
        </div>
      </button>
    </div>
  );
}

export default SellerProductRow;
