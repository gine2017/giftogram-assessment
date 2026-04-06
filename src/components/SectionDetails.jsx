export default function SectionDetails({ title, description, children }) {
  return (
    <div className="w-full flex flex-col gap-3 border-l-4 border-primary px-4 h-fit">
      <h2 className="text-primary-black font-semibold text-xl md:text-2xl ">
        {title}
      </h2>
      <p className="text-base text-primary-gray">{description}</p>
      {children}
    </div>
  );
}
