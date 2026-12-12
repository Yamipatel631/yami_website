"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "cn";

interface ScreenshotFrameProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  caption?: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
}

export function ScreenshotFrame({
  src,
  alt,
  placeholderLabel,
  caption,
  priority = false,
  aspectClassName = "aspect-[16/10]",
  className,
}: ScreenshotFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  return (
    <figure className={cn("group flex flex-col", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-[#E4E5DB] bg-[#F0EEE5] shadow-xs",
          aspectClassName
        )}
      >
        {/* Subtle browser top chrome */}
        <div className="flex h-7 items-center gap-1.5 border-b border-[#E4E5DB] bg-[#FFFEFA] px-3">
          <span className="size-2 rounded-full bg-[#E4E5DB]" />
          <span className="size-2 rounded-full bg-[#E4E5DB]" />
          <span className="size-2 rounded-full bg-[#C5D5C5]" />
          <span className="ml-2 truncate font-mono text-[10px] text-[#929B91]">
            {caption || alt}
          </span>
        </div>

        <div className="relative h-[calc(100%-1.75rem)] w-full">
          {showImage && src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#C5D5C5_1px,transparent_1px)] [background-size:18px_18px] p-6 text-center">
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-[#E4E5DB] bg-[#FFFEFA] text-[#174C3C] shadow-xs">
                <ImageIcon className="size-5" />
              </div>
              <p className="font-mono text-xs font-medium tracking-wide text-[#174C3C]">
                {placeholderLabel}
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#68736B]">
                Authentic project screenshot slot ready for upload
              </p>
            </div>
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 font-mono text-xs text-[#929B91]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
