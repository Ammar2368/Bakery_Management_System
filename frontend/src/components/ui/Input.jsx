function Input({
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
      w-full
      rounded-2xl
      bg-white/10
      border
      border-white/10
      px-5
      py-4
      text-white
      placeholder:text-gray-300
      backdrop-blur-xl
      outline-none
      focus:border-violet-500
      transition-all
      duration-300
      "
    />
  );
}

export default Input;