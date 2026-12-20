import Image from "next/image";
import MarqueeTrack from "@/components/MarqueeTrack";

export interface GalleryPhoto {
  file: string;
  alt: string;
  width: number;
  height: number;
  /** Vertical focus point (0-100, % from top) used when cropped in a pair tile. */
  focusY?: number;
}

export type GalleryColumn =
  | { type: "single"; photo: GalleryPhoto }
  | { type: "pair"; photos: [GalleryPhoto, GalleryPhoto] };

// As colunas se repetem só para o efeito de rolagem: as cópias vão com alt vazio.
function SingleTile({ photo, copy }: { photo: GalleryPhoto; copy: boolean }) {
  return (
    <Image
      src={`/images/${photo.file}.webp`}
      alt={copy ? "" : photo.alt}
      width={photo.width}
      height={photo.height}
      sizes="400px"
      className="h-56 w-auto shrink-0 rounded-2xl object-cover sm:h-64"
    />
  );
}

function PairTile({ photos, copy }: { photos: [GalleryPhoto, GalleryPhoto]; copy: boolean }) {
  return (
    <div className="flex h-56 w-48 shrink-0 flex-col gap-2 sm:h-64 sm:w-56">
      {photos.map((photo, i) => (
        <div key={`${photo.file}-${i}`} className="relative h-1/2 w-full overflow-hidden rounded-2xl">
          <Image
            src={`/images/${photo.file}.webp`}
            alt={copy ? "" : photo.alt}
            fill
            sizes="224px"
            className="object-cover"
            style={{ objectPosition: `50% ${photo.focusY ?? 20}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export default function PhotoMarquee({ columns }: { columns: GalleryColumn[] }) {
  const items = [...columns, ...columns, ...columns, ...columns];

  return (
    <div className="group overflow-hidden">
      <MarqueeTrack className="flex w-max items-center gap-2">
        {items.map((col, i) =>
          col.type === "single" ? (
            <SingleTile
              key={`${col.photo.file}-${i}`}
              photo={col.photo}
              copy={i >= columns.length}
            />
          ) : (
            <PairTile
              key={`${col.photos[0].file}-${col.photos[1].file}-${i}`}
              photos={col.photos}
              copy={i >= columns.length}
            />
          ),
        )}
      </MarqueeTrack>
    </div>
  );
}
