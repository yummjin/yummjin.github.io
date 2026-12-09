import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ITEMS = [
  {
    id: 0,
    src: "/images/wmi/absolution.webp",
    alt: "Absolution",
    href: "https://open.spotify.com/intl-ko/album/0HcHPBu9aaF1MxOiZmUQTl",
  },
  {
    id: 1,
    src: "/images/wmi/illmatic.webp",
    alt: "Illmatic",
    href: "https://open.spotify.com/intl-ko/album/3kEtdS2pH6hKcMU9Wioob1",
  },
  {
    id: 2,
    src: "/images/wmi/chapter3.webp",
    alt: "Chapter 3",
    href: "https://open.spotify.com/intl-ko/album/3PPNIlmvYZ5BHDgCF0Sj74",
  },
  {
    id: 3,
    src: "/images/wmi/mighty_03.webp",
    alt: "Mighty 03",
    href: "/playground/mighty/",
  },
];

const CARD_PX = 100;
const GAP_PX = 12;
const VISIBLE = 3;

export function HomeWmiCarousel() {
  const [index, setIndex] = useState(0);
  const max = Math.max(0, ITEMS.length - VISIBLE);

  return (
    <section>
      <div className="px-content py-content mx-auto max-w-[1000px] md:py-12">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{
              gap: GAP_PX,
              transform: `translateX(-${index * (CARD_PX + GAP_PX)}px)`,
            }}
          >
            {ITEMS.map((item) => {
              const inner = (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              );
              const isExternal = item.href?.startsWith("http");
              const className =
                "border-border relative shrink-0 overflow-hidden border transition-opacity hover:opacity-75";
              const style = { width: CARD_PX, height: CARD_PX };

              if (!item.href) {
                return (
                  <div key={item.id} className={className} style={style}>
                    {inner}
                  </div>
                );
              }
              if (isExternal) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                    style={style}
                  >
                    {inner}
                  </a>
                );
              }
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={className}
                  style={style}
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="border-border mt-6 flex items-center justify-between border-t border-dashed pt-4">
          <span className="text-body-small text-muted">
            What&apos;s My Interest
          </span>
          <div className="border-border flex border">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="text-body-small text-foreground px-3 py-1 disabled:opacity-30"
            >
              PREV
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(max, i + 1))}
              disabled={index >= max}
              className="text-body-small text-foreground border-border border-l px-3 py-1 disabled:opacity-30"
            >
              NEXT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
