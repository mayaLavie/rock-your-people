import Image from "next/image";
import type { ReactNode } from "react";
import { WHATSAPP_GREETING_URL } from "@/lib/contact";
import { productSlugForDetailId } from "@/lib/tracking/products";
const STAGE_SECTION_BG_SRC = "/images/page%201%20F.png";
const DJ_SECTION_BG_SRC = "/images/dj-party-neon-bg.png";
const BEER_SECTION_BG_SRC = "/images/beer-venarima-bg.jpeg";

type ProductDetail = (typeof import("@/lib/product-details").PRODUCT_DETAIL_SECTIONS)[number];

const HEBREW_SUBHEADLINE =
  "mt-6 text-xl font-medium leading-snug sm:text-2xl";
const HEBREW_BODY = "mt-6 max-w-xl text-base leading-relaxed sm:text-lg";
const HEBREW_BULLETS = "mt-8 space-y-3";
const DETAIL_HEADLINE =
  "font-display text-4xl uppercase leading-tight sm:text-5xl lg:text-6xl";
const DETAIL_CTA =
  "inline-flex w-fit rounded-[5px] border px-6 py-2 text-sm font-medium tracking-wide transition";
const DETAIL_SECTION_PAD = "px-4 py-16 sm:px-6 sm:py-20 lg:px-10";
const STAGE_SECTION_PAD =
  "px-4 pb-16 pt-[40px] sm:px-6 sm:pb-20 sm:pt-[40px] lg:px-10";
const WORKSHOP_SECTION_PAD =
  "px-4 pb-16 pt-[20px] sm:px-6 sm:pb-20 sm:pt-[20px] lg:px-10";

type ProductDetailSectionProps = {
  detail: ProductDetail;
};

function HebrewSubheadline({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <p lang="he" dir="rtl" className={`font-hebrew text-pretty ${className}`}>
      {children}
    </p>
  );
}

function HebrewBody({ className, children }: { className: string; children: string }) {
  return (
    <p lang="he" dir="rtl" className={`font-hebrew text-pretty ${className}`}>
      {children}
    </p>
  );
}

function HebrewBodyParagraphs({
  className,
  paragraphs,
}: {
  className: string;
  paragraphs: readonly string[];
}) {
  return (
    <>
      {paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          lang="he"
          dir="rtl"
          className={`font-hebrew text-pretty ${className}`}
        >
          {paragraph}
        </p>
      ))}
    </>
  );
}

function HebrewBulletsHeading({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <p lang="he" dir="rtl" className={`font-hebrew text-pretty ${className}`}>
      {children}
    </p>
  );
}

function HebrewBullets({
  className,
  items,
}: {
  className: string;
  items: readonly string[];
}) {
  return (
    <ul lang="he" dir="rtl" className={`font-hebrew ${className}`}>
      {items.map((item) => {
        const separatorIndex = item.search(/[:.] /);
        const hasLabel = separatorIndex > 0 && separatorIndex < 40;
        const label = hasLabel ? item.slice(0, separatorIndex + 1) : null;
        const rest = hasLabel ? item.slice(separatorIndex + 1).trimStart() : item;
        const startsWithEmoji = /^\p{Extended_Pictographic}/u.test(item);

        return (
          <li key={item} className="flex gap-3 text-base leading-relaxed sm:text-lg">
            {startsWithEmoji ? null : (
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80" />
            )}
            <span>
              {label ? <strong className="font-bold">{label}</strong> : null}
              {label ? ` ${rest}` : rest}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function HebrewCta({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <a
      href={WHATSAPP_GREETING_URL}
      target="_blank"
      rel="noopener noreferrer"
      lang="he"
      className={`font-hebrew ${className}`}
    >
      {children}
    </a>
  );
}

/** RTL Hebrew copy block — flush right on LTR pages */
function HebrewCopyBlock({ children }: { children: ReactNode }) {
  return (
    <div lang="he" dir="rtl" className="w-full text-right">
      {children}
    </div>
  );
}

export function ProductDetailSection({ detail }: ProductDetailSectionProps) {
  if (detail.theme === "trio") {
    return <Trio360Detail detail={detail} />;
  }
  if (detail.theme === "stage") {
    return <YourPeopleOnStageDetail detail={detail} />;
  }
  if (detail.theme === "beer") {
    return <BeerDetail detail={detail} />;
  }
  return <LeadershipWorkshopDetail detail={detail} />;
}

function DetailContent({
  headingId,
  headline,
  headlineSlot,
  subheadlineSlot,
  subheadline,
  bodySlot,
  body,
  bulletsSlot,
  bullets,
  ctaSlot,
  cta,
  headlineClass,
  subheadlineClass,
  bodyClass,
  bulletClass,
  ctaClass,
}: {
  headingId: string;
  headline: string;
  headlineSlot?: ReactNode;
  subheadlineSlot?: ReactNode;
  subheadline: string;
  bodySlot?: ReactNode;
  body: string;
  bulletsSlot?: ReactNode;
  bullets: readonly string[];
  ctaSlot?: ReactNode;
  cta: string;
  headlineClass: string;
  subheadlineClass: string;
  bodyClass: string;
  bulletClass: string;
  ctaClass: string;
}) {
  return (
    <div className="flex flex-col justify-center">
      {headlineSlot ?? (
        <h2 id={headingId} className={headlineClass}>
          {headline}
        </h2>
      )}
      {subheadlineSlot ?? <p className={subheadlineClass}>{subheadline}</p>}
      {bodySlot ?? <p className={bodyClass}>{body}</p>}
      {bulletsSlot ?? (
        <ul className={`mt-8 space-y-3 ${bulletClass}`}>
          {bullets.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed sm:text-lg">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80" />
              {item}
            </li>
          ))}
        </ul>
      )}
      {ctaSlot ?? (
        <a
          href={WHATSAPP_GREETING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaClass}
        >
          {cta}
        </a>
      )}
    </div>
  );
}

function HebrewDetailCopy({
  detail,
  subheadlineClass,
  bodyClass,
  bulletClass,
  bulletsHeadingClass,
  ctaClass,
}: {
  detail: ProductDetail;
  subheadlineClass: string;
  bodyClass: string;
  bulletClass: string;
  bulletsHeadingClass?: string;
  ctaClass: string;
}) {
  const bodyParagraphs =
    "bodyParagraphs" in detail && detail.bodyParagraphs.length > 0
      ? detail.bodyParagraphs
      : null;
  const bulletsHeading =
    "bulletsHeading" in detail ? detail.bulletsHeading : "";
  const secondaryBulletsHeading =
    "secondaryBulletsHeading" in detail ? detail.secondaryBulletsHeading : "";
  const secondaryBullets =
    "secondaryBullets" in detail ? detail.secondaryBullets : [];
  const closingBody = "closingBody" in detail ? detail.closingBody : "";

  return {
    subheadlineSlot: (
      <HebrewSubheadline className={subheadlineClass}>{detail.subheadline}</HebrewSubheadline>
    ),
    bodySlot: bodyParagraphs ? (
      <HebrewBodyParagraphs className={bodyClass} paragraphs={bodyParagraphs} />
    ) : detail.body ? (
      <HebrewBody className={bodyClass}>{detail.body}</HebrewBody>
    ) : null,
    bulletsHeadingSlot:
      bulletsHeading && bulletsHeadingClass ? (
        <HebrewBulletsHeading className={bulletsHeadingClass}>
          {bulletsHeading}
        </HebrewBulletsHeading>
      ) : null,
    bulletsSlot:
      detail.bullets.length > 0 ? (
        <HebrewBullets className={bulletClass} items={detail.bullets} />
      ) : null,
    secondaryBulletsHeadingSlot:
      secondaryBulletsHeading && bulletsHeadingClass ? (
        <HebrewBulletsHeading className={bulletsHeadingClass}>
          {secondaryBulletsHeading}
        </HebrewBulletsHeading>
      ) : null,
    secondaryBulletsSlot:
      secondaryBullets.length > 0 ? (
        <HebrewBullets className={bulletClass} items={secondaryBullets} />
      ) : null,
    closingBodySlot: closingBody ? (
      <HebrewBody className={bodyClass}>{closingBody}</HebrewBody>
    ) : null,
    ctaSlot: <HebrewCta className={ctaClass}>{detail.cta}</HebrewCta>,
  };
}

function Trio360Detail({ detail }: ProductDetailSectionProps) {
  const hebrew = HebrewDetailCopy({
    detail,
    subheadlineClass: `${HEBREW_SUBHEADLINE} font-bold text-[#FBEEE3]`,
    bodyClass: `${HEBREW_BODY} text-[#FBEEE3]/90`,
    bulletClass: `${HEBREW_BULLETS} text-[#FBEEE3]`,
    ctaClass: `${DETAIL_CTA} mt-10 border-[#FBEEE3] bg-[#FBEEE3] text-[#1e1c1c] hover:bg-transparent hover:text-[#FBEEE3]`,
  });

  return (
    <section
      data-product={productSlugForDetailId(detail.id)}
      id={detail.id}
      className={`relative overflow-hidden bg-[#1e1c1c] ${DETAIL_SECTION_PAD}`}
      aria-labelledby={`${detail.id}-heading`}
    >
      <Image
        src={DJ_SECTION_BG_SRC}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-black/30"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-3xl [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] lg:max-w-4xl">
        <h2
          id={`${detail.id}-heading`}
          className={`${DETAIL_HEADLINE} text-[#FBEEE3]`}
        >
          {detail.headline}
        </h2>
        <HebrewCopyBlock>
          {hebrew.subheadlineSlot}
          {hebrew.bodySlot}
          {hebrew.bulletsSlot}
          {hebrew.closingBodySlot}
          {hebrew.ctaSlot}
        </HebrewCopyBlock>
      </div>
      <div
        className="absolute inset-x-0 bottom-[10px] h-2.5 bg-[#FBEEE3] md:hidden"
        aria-hidden
      />
    </section>
  );
}

function BeerDetail({ detail }: ProductDetailSectionProps) {
  const hebrew = HebrewDetailCopy({
    detail,
    subheadlineClass:
      "mt-6 text-[22px] font-bold leading-snug text-[#ff4e1a]",
    bodyClass: "mt-6 max-w-xl text-[20px] leading-relaxed text-[#3D2E2A]",
    bulletClass: `${HEBREW_BULLETS} text-[20px] text-[#3D2E2A]`,
    ctaClass: `${DETAIL_CTA} mt-10 border-[#D72866] bg-[#D72866] text-cream hover:bg-transparent hover:text-[#D72866]`,
  });

  return (
    <section
      data-product={productSlugForDetailId(detail.id)}
      id={detail.id}
      className="relative overflow-hidden bg-cream-muted"
      aria-labelledby={`${detail.id}-heading`}
    >
      <div className="relative w-full">
        <div className="relative aspect-[3/2] w-full sm:aspect-[16/9]">
          <Image
            src={BEER_SECTION_BG_SRC}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_65%]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-cream-muted/25"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream-muted/95 via-cream-muted/50 to-transparent sm:h-32"
            aria-hidden
          />
          <h2
            id={`${detail.id}-heading`}
            lang="he"
            dir="rtl"
            className="absolute inset-x-0 top-4 z-10 text-center font-hebrew text-5xl font-bold leading-none text-magenta sm:top-6 sm:text-6xl lg:text-7xl"
          >
            {detail.headline}
          </h2>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6 sm:pb-28 sm:pt-8 lg:max-w-4xl lg:px-10 lg:pb-32">
        <HebrewCopyBlock>
          {hebrew.subheadlineSlot}
          {hebrew.bodySlot}
          {hebrew.bulletsSlot}
          {hebrew.closingBodySlot}
          {hebrew.ctaSlot}
        </HebrewCopyBlock>
      </div>
      <div
        className="absolute inset-x-0 bottom-[10px] h-2.5 bg-[#FBEEE3] md:hidden"
        aria-hidden
      />
    </section>
  );
}

function YourPeopleOnStageDetail({ detail }: ProductDetailSectionProps) {
  const hebrew = HebrewDetailCopy({
    detail,
    subheadlineClass: `${HEBREW_SUBHEADLINE} text-[#FBEEE3]`,
    bodyClass: "mt-[10px] max-w-xl text-base leading-relaxed sm:text-lg text-[#FBEEE3]/90",
    bulletClass: "mt-[10px] space-y-1.5 text-[#FBEEE3]",
    ctaClass: `${DETAIL_CTA} mt-6 border-[#FFE34D] bg-[#FFE34D] text-[#1e1c1c] hover:bg-transparent hover:text-[#FFE34D]`,
  });

  return (
    <section
      data-product={productSlugForDetailId(detail.id)}
      id={detail.id}
      className={`relative min-h-dvh overflow-hidden bg-[#1e1c1c] md:min-h-0 ${STAGE_SECTION_PAD}`}
      aria-labelledby={`${detail.id}-heading`}
    >
      <Image
        src={STAGE_SECTION_BG_SRC}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-left sm:object-center"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#1e1c1c]/80"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1e1c1c] via-[#1e1c1c]/40 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-3xl lg:max-w-4xl">
        <h2
          id={`${detail.id}-heading`}
          lang="he"
          dir="rtl"
          className={`${DETAIL_HEADLINE} text-right font-bold text-[#FFE34D]`}
        >
          {detail.headline}
        </h2>
        <HebrewCopyBlock>
          {hebrew.subheadlineSlot}
          {hebrew.bodySlot}
          {hebrew.bulletsSlot}
          {hebrew.ctaSlot}
        </HebrewCopyBlock>
      </div>
      <div
        className="absolute inset-x-0 bottom-[10px] h-2.5 bg-[#FBEEE3] md:hidden"
        aria-hidden
      />
    </section>
  );
}

function LeadershipWorkshopDetail({ detail }: ProductDetailSectionProps) {
  const bodyClass = `${HEBREW_BODY} text-[#06131D]/85`;
  const hebrew = HebrewDetailCopy({
    detail,
    subheadlineClass: `mt-6 text-2xl font-semibold leading-snug sm:text-3xl text-[#FBEEE3]`,
    bodyClass,
    bulletClass: `${HEBREW_BULLETS} text-[#06131D]`,
    bulletsHeadingClass: "mt-8 text-lg font-medium text-[#FAF0E4] sm:text-xl",
    ctaClass: `${DETAIL_CTA} mt-10 border-[#FAF0E4] bg-[#FAF0E4] text-[#06131D] hover:bg-transparent hover:text-[#FAF0E4]`,
  });

  return (
    <section
      data-product={productSlugForDetailId(detail.id)}
      id={detail.id}
      className={`relative z-10 -mt-1 min-h-[calc(100dvh-var(--site-header-height))] overflow-hidden bg-[#6DB380] md:min-h-0 ${WORKSHOP_SECTION_PAD}`}
      aria-labelledby={`${detail.id}-heading`}
    >
      <div className="relative mx-auto max-w-3xl lg:max-w-4xl">
        <h2
          id={`${detail.id}-heading`}
          className={`${DETAIL_HEADLINE} text-[#FAF0E4]`}
        >
          {detail.headline}
        </h2>
        <HebrewCopyBlock>
          {hebrew.subheadlineSlot}
          {hebrew.bodySlot}
          {hebrew.bulletsHeadingSlot}
          {hebrew.bulletsSlot}
          {hebrew.secondaryBulletsHeadingSlot}
          {hebrew.secondaryBulletsSlot}
          {hebrew.closingBodySlot}
          {hebrew.ctaSlot}
        </HebrewCopyBlock>
      </div>
      <div className="h-2.5 w-full shrink-0 md:hidden" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-[10px] h-2.5 bg-[#FBEEE3] md:hidden"
        aria-hidden
      />
    </section>
  );
}
