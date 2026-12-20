import type { CSSProperties, ReactNode } from "react";
import {
  ExpandableCaptionProvider,
  ExpandableImage,
} from "@/components/ExpandableImage";

type MetaPair = {
  label: string;
  value: string;
};

const CASE_IMAGE_SIZES =
  "(max-width: 800px) calc(100vw - 48px), (max-width: 1920px) 58.334vw, 1305px";
const CASE_FRAMED_IMAGE_SIZES =
  "(max-width: 800px) calc(100vw - 80px), (max-width: 900px) calc(58.334vw - 32px), (max-width: 1920px) calc(58.334vw - 64px), 1241px";

export function CaseHero({
  title,
  subtitle,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageQuality,
  imageSizes,
  imageUnoptimized = false,
  framed = false,
  divider = true,
  titleGap = 28,
  framePadding = "40px 0",
  frameGap,
  frameClassName,
  imageStyle,
  beforeImage,
  tldr,
  layout = "default",
  fullBleed = false,
  heroFooter,
  metaLeft,
  metaRight,
  skills,
}: {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageQuality?: number;
  imageSizes?: string;
  imageUnoptimized?: boolean;
  framed?: boolean;
  divider?: boolean;
  titleGap?: number;
  framePadding?: string;
  frameGap?: number;
  frameClassName?: string;
  imageStyle?: CSSProperties;
  beforeImage?: ReactNode;
  tldr?: ReactNode;
  layout?: "default" | "split";
  fullBleed?: boolean;
  heroFooter?: ReactNode;
  metaLeft: MetaPair[];
  metaRight: MetaPair[];
  skills?: string[];
}) {
  const isSplit = layout === "split";
  const isFullBleed = fullBleed && !isSplit;
  const imageFrame = (
    <div
      className={`case-hero-media${frameClassName ? ` ${frameClassName}` : ""}${framed && !isFullBleed ? " case-hero-media--framed" : ""}${isSplit ? " case-hero-media--split" : ""}${isFullBleed ? " case-hero-media--bleed" : ""}`}
      style={
        framed && !isFullBleed
          ? {
              padding: framePadding,
              gap: frameGap,
            }
          : undefined
      }
    >
      <ExpandableImage
        src={image}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        priority
        quality={imageQuality}
        sizes={
          imageSizes ??
          (isFullBleed
            ? "100vw"
            : isSplit
              ? "(max-width: 800px) calc(100vw - 48px), 29.167vw"
              : CASE_IMAGE_SIZES)
        }
        unoptimized={imageUnoptimized}
        fillTrigger={!framed || Boolean(heroFooter) || isSplit || isFullBleed}
        style={{
          width:
            isFullBleed
              ? "100%"
              : framed && !heroFooter && !isSplit
                ? "auto"
                : isSplit
                  ? "auto"
                  : "100%",
          maxWidth: isFullBleed ? "none" : "100%",
          height: "auto",
          ...imageStyle,
        }}
      />
      {heroFooter}
    </div>
  );

  const titleBlock = (
    <div
      className="case-hero-copy"
      style={{ display: "flex", flexDirection: "column", gap: titleGap }}
    >
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          lineHeight: "32px",
          margin: 0,
          color: "#302A27",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: 18,
          fontWeight: 400,
          lineHeight: "27px",
          margin: 0,
          color: "#302A27",
        }}
      >
        {subtitle}
      </p>
    </div>
  );

  const metaAndRest = (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: 50,
          rowGap: 25,
          marginTop: isSplit ? 32 : 50,
        }}
        className="case-meta"
      >
        {metaLeft.map((item, i) => (
          <div key={item.label} style={{ gridColumn: 1, gridRow: i + 1 }}>
            <p className="meta-label">{item.label}</p>
            <p className="meta-value">{item.value}</p>
          </div>
        ))}
        {metaRight.map((item, i) => (
          <div key={item.label} style={{ gridColumn: 2, gridRow: i + 1 }}>
            <p className="meta-label">{item.label}</p>
            <p className="meta-value">{item.value}</p>
          </div>
        ))}
      </div>

      {skills && skills.length > 0 ? (
        <div className="case-skills" style={{ marginTop: 25 }}>
          <p className="meta-label" style={{ width: "auto" }}>
            Skills
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 16,
            }}
          >
            {skills.map((skill) => (
              <span key={skill} className="skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {tldr ? (
        <div className="case-tldr-wrap" style={{ marginTop: 50 }}>
          {tldr}
        </div>
      ) : null}

      {divider ? <hr className="case-divider" style={{ marginTop: 50 }} /> : null}

      <style>{`
        @media (max-width: 800px) {
          .case-meta {
            grid-template-columns: 1fr !important;
          }
          .case-meta > div {
            grid-column: 1 !important;
            grid-row: auto !important;
          }
        }
      `}</style>
    </>
  );

  const heroCopy = isSplit ? (
    <>
      {titleBlock}
      <div className="case-hero-stage">
        <div className="case-hero-stage-image">{imageFrame}</div>
      </div>
    </>
  ) : (
    <>
      {titleBlock}
      {beforeImage ? (
        <div style={{ marginTop: 50 }}>{beforeImage}</div>
      ) : null}
      {isFullBleed ? null : imageFrame}
    </>
  );

  if (isFullBleed) {
    return (
      <>
        {imageFrame}
        <div className="case-shell" style={{ paddingTop: 50 }}>
          {titleBlock}
          {beforeImage ? (
            <div style={{ marginTop: 50 }}>{beforeImage}</div>
          ) : null}
          {metaAndRest}
        </div>
      </>
    );
  }

  return (
    <div
      className={`case-shell${isSplit ? " case-hero--split" : ""}`}
      style={{ paddingTop: isSplit ? 40 : 80 }}
    >
      {heroCopy}
      {metaAndRest}
    </div>
  );
}

export function CaseImage({
  src,
  alt,
  width,
  height,
  caption,
  framed = false,
  framePadding,
  frameStyle,
  frameClassName,
  imageStyle,
  objectFit,
  quality,
  sizes,
  unoptimized = false,
  children,
}: {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  caption?: string;
  framed?: boolean;
  framePadding?: string;
  frameStyle?: CSSProperties;
  frameClassName?: string;
  imageStyle?: CSSProperties;
  objectFit?: CSSProperties["objectFit"];
  quality?: number;
  sizes?: string;
  unoptimized?: boolean;
  children?: ReactNode;
}) {
  const frameClass = framed
    ? `case-image-frame${frameClassName ? ` ${frameClassName}` : ""}`
    : frameClassName;
  const style: CSSProperties | undefined =
    framed || framePadding || frameStyle
      ? {
          ...(framePadding ? { padding: framePadding } : null),
          ...frameStyle,
        }
      : undefined;

  return (
    <figure className="case-figure">
      <ExpandableCaptionProvider caption={caption}>
        <div className={frameClass} style={style}>
          {children ? (
            children
          ) : src && alt != null && width != null && height != null ? (
            <ExpandableImage
              src={src}
              alt={alt}
              width={width}
              height={height}
              fillTrigger
              caption={caption}
              quality={quality}
              sizes={
                sizes ??
                (framed ? CASE_FRAMED_IMAGE_SIZES : CASE_IMAGE_SIZES)
              }
              unoptimized={unoptimized}
              style={{
                width: "100%",
                height: objectFit ? "100%" : "auto",
                ...(objectFit
                  ? {
                      aspectRatio: `${width} / ${height}`,
                      objectFit,
                    }
                  : null),
                ...imageStyle,
              }}
            />
          ) : null}
        </div>
      </ExpandableCaptionProvider>
      {caption ? <figcaption className="case-caption">{caption}</figcaption> : null}
    </figure>
  );
}

/** Framer Frame 20 callout (e.g. problem statement) with caption */
export function CaseCallout({
  children,
  caption,
  framePadding,
}: {
  children: ReactNode;
  caption?: string;
  framePadding?: string;
}) {
  return (
    <figure className="case-figure">
      <div
        className="case-image-frame case-callout-frame"
        style={framePadding ? { padding: framePadding } : undefined}
      >
        {children}
      </div>
      {caption ? <figcaption className="case-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function CaseSectionLabel({ children }: { children: ReactNode }) {
  return <p className="case-section-label">{children}</p>;
}

export function CaseTextBlock({ children }: { children: ReactNode }) {
  return <div className="case-text-block">{children}</div>;
}
