import Link from "next/link";
import Image from "next/image";
export default function CategoryCard({ c }: { c: any }) {
  return (
    <Link href={`/search?category=${c.slug}`} className="relative rounded-2xl overflow-hidden h-36 group block">
      {c.image && <Image src={c.image} alt={c.name} fill className="object-cover group-hover:scale-105 transition" sizes="(max-width:768px) 50vw, 25vw" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <div className="absolute bottom-0 p-4"><p className="text-white font-semibold">{c.name}</p><p className="text-white/80 text-xs line-clamp-1">{c.description}</p></div>
    </Link>
  );
}
