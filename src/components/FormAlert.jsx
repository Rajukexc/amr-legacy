export const FORM_SUCCESS_MESSAGE =
  "Thank you! Your enquiry has been sent. Our team will contact you shortly.";

export default function FormAlert({ type = "success", message, className = "" }) {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      role="alert"
      className={`mb-5 rounded-xl border px-5 py-4 text-center text-sm leading-relaxed md:text-base ${className} ${
        isSuccess
          ? "border-[#b7dfc9] bg-[#e6f4ea] text-[#1e4620]"
          : "border-[#f5c2c7] bg-[#fce8ea] text-[#842029]"
      }`}
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      {message}
    </div>
  );
}
