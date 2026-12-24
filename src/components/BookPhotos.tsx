"use client";

import { useI18n } from "@/lib/i18n/LocaleProvider";

const PHOTOS = [
  {
    src: "/images/book/set-cover.jpg",
    altKey: "bookPhotoCoverAlt" as const,
  },
  {
    src: "/images/book/open-interior.jpg",
    altKey: "bookPhotoInteriorAlt" as const,
  },
];

type Props = {
  /** Compact row for home purchase entry; larger stack for details page */
  variant?: "home" | "detail";
};

export function BookPhotos({ variant = "detail" }: Props) {
  const { t } = useI18n();
  const detail = variant === "detail";

  return (
    <div
      className={
        detail
          ? "mt-6 grid gap-3 sm:grid-cols-2"
          : "mt-5 grid grid-cols-2 gap-2 sm:gap-3"
      }
    >
      {PHOTOS.map((photo) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo.src}
          src={photo.src}
          alt={t(photo.altKey)}
          className={
            detail
              ? "h-auto w-full border border-line/80 object-cover"
              : "aspect-[4/3] w-full border border-line/80 object-cover"
          }
        />
      ))}
    </div>
  );
}
