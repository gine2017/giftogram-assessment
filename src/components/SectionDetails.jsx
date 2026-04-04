export default function SectionDetails({ title, description, alert }) {
  return (
    <div className="w-1/3 flex flex-col gap-3 border-l-6 border-primary px-4 ">
      <h2 className="text-primary-black font-semibold text-headingTwo ">
        {title}
      </h2>
      <p className="text-lg text-primary-gray">{description}</p>
      {alert && <div>alert</div>}
    </div>
  );
}
