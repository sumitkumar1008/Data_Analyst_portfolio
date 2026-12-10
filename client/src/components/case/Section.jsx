export default function Section({ title, children }) {
  return (
    <section data-reveal className="rounded-[14px] border border-[#DDE3EA] bg-white p-5 sm:p-6">
      {title && (
        <h2 className="text-base font-bold uppercase tracking-tight text-[#14243B] sm:text-[18px]">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
