import Image from "next/image";

/* Fixed photo (public/bg.jpg) behind every page. next/image serves a resized, compressed copy. */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <Image src="/bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
    </div>
  );
}
