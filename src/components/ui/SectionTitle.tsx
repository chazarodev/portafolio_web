
export default function SectionTitle({children} : {children: string}) {
  return (
    <h2 className="text-3xl font-bold text-light-shades mb-8 tracking-tight">
        <span className="text-brand">#</span> {children}
    </h2>
  );
}
