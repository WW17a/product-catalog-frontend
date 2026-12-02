import { Button } from "antd";

function CustomButton({
  icon,
  className,
  type,
  text,
  onClick,
  loading,
  disabled,
}) {
  return (
    <Button
      className={`${className}`}
      type={type}
      onClick={onClick}
      icon={icon}
      loading={loading}
      disabled={disabled}
    >
      {text}
    </Button>
  );
}

export default CustomButton;
