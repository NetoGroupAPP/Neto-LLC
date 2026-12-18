import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
const images = {
  core: ["planets/neto-core", 1200, 1200],
  universe: ["universe/neto-universe", 1600, 900],
  connected: ["capabilities/connected-services", 1280, 720],
  phone: ["capabilities/mobile-products", 1280, 720],
  lens: ["capabilities/creative-production", 1280, 720],
  shared: ["atmosphere/shared-vision", 1664, 936],
} as const;
type Subject = keyof typeof images;

export function IntroArt({ subject }: { subject: Subject }) {
  const [file, width, height] = images[subject];
  return (
    <Image
      className={`intro-art intro-${subject}`}
      src={`/images/${file}.webp`}
      alt=""
      width={width}
      height={height}
      sizes="(max-width: 700px) 90vw, (max-width: 1600px) 45vw, 740px"
    />
  );
}

export function DetailIntro({
  label,
  title,
  description,
  art,
}: {
  label: string;
  title: string;
  description: string;
  art?: Subject;
}) {
  return (
    <div className="container detail-intro" data-art={art}>
      <Link href="/" className="inline-link detail-back">
        <ArrowLeft size={14} /> Back to the universe
      </Link>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      {art && <IntroArt subject={art} />}
    </div>
  );
}
