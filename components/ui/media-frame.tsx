import { Fragment } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/data/types";
import { cn } from "@/lib/cn";
import { ImageIcon } from "./icons";

type MediaFrameProps = {
  asset: ImageAsset;
  /** Passed to next/image so the browser picks the right file size. */
  sizes: string;
  shape?: "rect" | "circle";
  /** Load immediately (above-the-fold images). */
  eager?: boolean;
  className?: string;
};

/**
 * Renders the real image once `asset.ready` is true. Until then it shows a
 * labeled placeholder with the exact /public path and recommended size.
 */
export function MediaFrame({ asset, sizes, shape = "rect", eager = false, className }: MediaFrameProps) {
  const frameClass = cn(
    "relative isolate overflow-hidden",
    shape === "circle" ? "rounded-full" : "rounded-lg",
    className,
  );

  if (asset.ready) {
    return (
      <div
        className={cn(frameClass, "bg-surface-high")}
        style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
    );
  }

  const publicPath = `/public${asset.src}`;

  return (
    <div
      role="img"
      aria-label={`Placeholder for ${asset.label.toLowerCase()}`}
      title={`Add ${publicPath} (${asset.width} × ${asset.height} px), then set ready: true`}
      className={cn(frameClass, "bg-placeholder grid place-items-center")}
      style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-3 -z-10 border border-dashed border-white/15",
          shape === "circle" ? "rounded-full" : "rounded-md",
        )}
      />
      <div
        className={cn(
          "flex flex-col items-center gap-2 px-6 text-center",
          shape === "circle" ? "max-w-[78%]" : "max-w-[90%]",
        )}
      >
        <span className="grid size-10 place-items-center rounded-full bg-black/40 text-ink-muted shadow-card">
          <ImageIcon className="size-5" />
        </span>
        <span className="text-sm font-bold text-ink">{asset.label}</span>
        <code className="font-mono text-[11px] leading-snug text-ink-muted [overflow-wrap:anywhere]">
          {/* Allow line breaks after each "/" so the path wraps between folders. */}
          {publicPath.split("/").map((segment, index, all) => (
            <Fragment key={index}>
              {segment}
              {index < all.length - 1 ? (
                <>
                  /<wbr />
                </>
              ) : null}
            </Fragment>
          ))}
        </code>
        <span className="rounded-full bg-black/45 px-2.5 py-1 text-badge font-semibold text-ink-soft">
          {asset.width} × {asset.height} px · {aspectLabel(asset.width, asset.height)}
        </span>
      </div>
    </div>
  );
}

const COMMON_RATIOS: Array<[label: string, value: number]> = [
  ["1:1", 1],
  ["4:5", 4 / 5],
  ["3:4", 3 / 4],
  ["4:3", 4 / 3],
  ["3:2", 3 / 2],
  ["16:10", 16 / 10],
  ["16:9", 16 / 9],
  ["1.91:1", 1.91],
  ["9:16", 9 / 16],
];

function aspectLabel(width: number, height: number): string {
  const ratio = width / height;
  const match = COMMON_RATIOS.find(([, value]) => Math.abs(value - ratio) < 0.01);
  if (match) return match[0];
  const divisor = gcd(width, height);
  return `${width / divisor}:${height / divisor}`;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
