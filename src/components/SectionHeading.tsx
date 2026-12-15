export default function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className="text-3xl font-bold text-brand md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-lime" />
      {text && <p className="mt-5 text-lg text-gray-600">{text}</p>}
    </div>
  );
}
