import { Tag } from "antd";
import { MdClose } from "react-icons/md";

function FilterTag({ text, onClose }) {
  const handleClose = (e) => {
    e.preventDefault();
    onClose?.();
  };

  return (
    <Tag
      color="#EAEDFF"
      className="theme-tag rounded-2xl!"
    >
      <span>{text}</span>
      <button
        type="button"
        aria-label={`Remove ${text} filter`}
        onClick={handleClose}
        className="ml-1 inline-flex size-4 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-current hover:bg-black/10"
      >
        <MdClose aria-hidden="true" />
      </button>
    </Tag>
  );
}

export default FilterTag;
