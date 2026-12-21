import type { ImageMetadata } from "astro";
import type { Product, ProductImage } from "./products";
import sources from "./product-media-sources.json";

// Only the generated, watermarked copies are used in the catalog.
// The source manifest supplies the captions and checks photo IDs at compile time.
const images = import.meta.glob<ImageMetadata>("../assets/products-watermarked/{details/*,po-1}/*.jpg", {
  eager: true, import: "default",
});
type PhotoId = keyof typeof sources extends `app/assets/products/${infer Id}.jpg` ? Id : never;

function photo(id: PhotoId): ProductImage {
  const src = images[`../assets/products-watermarked/${id}.jpg`];
  if (!src) throw new Error(`Отсутствует фотография товара: ${id}`);
  return { src, alt: sources[`app/assets/products/${id}.jpg`].alt };
}

// Use rows when the order in the catalog matters. Other galleries use Masonry.
const rows = (ids: PhotoId[], title?: string) => ({ title, layout: "rows" as const, photos: ids.map(photo) });

// Video sources and original IDs: product-video-sources.json.
export const productMedia: Record<string, Pick<Product, "gallery" | "video"> & { image: ProductImage }> = {
  "tp-9": {
    image: photo("details/tp-9/01"),
    gallery: [{ photos: [photo("details/tp-9/02"), photo("details/tp-9/03")] }],
  },
  "skr-144": {
    image: photo("details/skr-144/05"),
    gallery: [
      rows([
        "details/skr-144/03", "details/skr-144/04", "details/mkr-144/01",
        "details/mkr-144/02", "details/skr-144/01", "details/sp-1-144/01",
        "details/sp-1-144/03", "details/skr-144/07", "details/skr-144/06",
      ]),
    ],
    video: { rutubeId: "bf175902c8655ed330f38f14da3332f1", title: "СКР-144, МКР-144 и СП-1-144: инструкция и ответы на вопросы", poster: photo("details/skr-144/05") },
  },
  "mkr-144": {
    image: photo("details/mkr-144/01"),
    gallery: [{ photos: [photo("details/mkr-144/02"), photo("details/mkr-144/03")] }],
    video: { rutubeId: "bf175902c8655ed330f38f14da3332f1", title: "СКР-144, МКР-144 и СП-1-144: инструкция и ответы на вопросы", poster: photo("details/mkr-144/01") },
  },
  "sp-1-144": {
    image: photo("details/sp-1-144/01"),
    gallery: [{ photos: [photo("details/sp-1-144/02"), photo("details/sp-1-144/03")] }],
    video: { rutubeId: "bf175902c8655ed330f38f14da3332f1", title: "СКР-144, МКР-144 и СП-1-144: инструкция и ответы на вопросы", poster: photo("details/sp-1-144/01") },
  },
  "kpm": {
    image: photo("details/kpm/06"),
    gallery: [
      rows([
        "details/kpm/05", "details/kpm/03", "details/kpm/04",
        "details/kpm/07", "details/kpm/08", "details/kpm/09",
        "details/kpm/10", "details/kpm/11", "details/kpm/12",
      ]),
    ],
    video: { rutubeId: "4222bdc70f5e564c4d6bfef85a4af6d1", title: "Прополка капусты культиваторами КПМ", poster: photo("details/kpm/06") },
  },
  "kpp-4": {
    image: photo("details/kpp-4/01"),
    gallery: [
      rows([
        "details/kpp-4/02", "details/kpp-4/03", "details/kpp-4/04",
        "details/kpp-4/05", "details/kpp-4/06", "details/kpp-4/07",
      ]),
    ],
    video: { rutubeId: "9a8a3b0568220666df1cb03d3aca2288", title: "Прополка свёклы культиватором КПП-4", poster: photo("details/kpp-4/01") },
  },
  "nout-18": {
    image: photo("details/nout-18/01"),
    gallery: [
      rows([
        "details/nout-18/04", "details/nout-18/05", "details/tp-9/01",
        "details/nout-18/09", "details/nout-18/10", "details/nout-18/07",
        "details/nout-18/11", "details/nout-18/12", "details/nout-18/13",
        "details/nout-18/03", "details/nout-18/08", "details/nout-18/14",
      ]),
    ],
    video: { rutubeId: "8e57a6e405645858c65bcedbc1c85747", title: "Уборка брокколи транспортером НОУТ-18", poster: photo("details/nout-18/01") },
  },
  "pvu-18": {
    image: photo("details/pvu-18/01"),
    gallery: [
      rows([
        "details/pvu-18/06", "details/pvu-18/07", "details/pvu-18/08",
        "details/pvu-18/09", "details/pvu-18/10", "details/pvu-18/11",
      ], "Модификация № 1"),
      rows([
        "details/pvu-18/05", "details/pvu-18/12", "details/pvu-18/13",
        "details/pvu-18/14", "details/pvu-18/15", "details/pvu-18/16",
      ], "Модификация № 2"),
    ],
    video: { rutubeId: "7d9c870c86143606ca69314f85c2af64", title: "Уборка перца платформой ПВУ-18", poster: photo("details/pvu-18/01") },
  },
  "tus-9p": {
    image: photo("details/tus-9p/01"),
    gallery: [
      rows([
        "details/tus-9p/04", "details/tus-9p/07", "details/tus-9p/05",
        "details/tus-9p/06", "details/tus-9p/08", "details/tus-9p/02",
        "details/tus-9p/09", "details/tus-9p/10", "details/tus-9p/11",
      ]),
    ],
    video: { rutubeId: "aabaae9a0411889ba2a28ef188235ad0", title: "Уборка салата Айсберг транспортером ТУС-9П", poster: photo("details/tus-9p/01") },
  },
  "nout-3": {
    image: photo("details/nout-3/01"),
    gallery: [
      rows([
        "details/nout-3/02", "details/nout-3/05", "details/nout-3/04",
        "details/nout-3/06", "details/nout-3/03", "details/nout-3/07",
      ]),
    ],
    video: { rutubeId: "19cfb99e9ef805a6584d56837371647e", title: "Уборка цукини транспортером НОУТ-3", poster: photo("details/nout-3/01") },
  },
  "nout-5": {
    image: photo("details/nout-5/01"),
    gallery: [
      rows([
        "details/nout-5/05", "details/nout-5/06", "details/nout-5/07",
        "details/nout-5/08", "details/nout-5/09", "details/nout-5/10",
      ]),
    ],
    video: { rutubeId: "c6206345a59cfe87a04408093c920b50", title: "Уборка капусты транспортером НОУТ-5", poster: photo("details/nout-5/01") },
  },
  "nout-6": {
    image: photo("details/nout-6/01"),
    gallery: [
      rows([
        "details/nout-6/05", "details/nout-6/03", "details/nout-6/06",
        "details/nout-6/02", "details/nout-6/04", "details/nout-6/07",
        "details/nout-6/08", "details/nout-6/09", "details/nout-6/10",
      ]),
    ],
    video: { rutubeId: "5f25f18e3971decb23b01099a5f31822", title: "Транспортер НОУТ-6.1: инструкция по эксплуатации", poster: photo("details/nout-6/01") },
  },
  "nout-1": {
    image: photo("details/nout-1/01"),
    video: { rutubeId: "8054955085357eab7c88514e036697d7", title: "Уборка мешков с картофелем транспортером НОУТ-1", poster: photo("details/nout-1/01") },
  },
  "lch-2": {
    image: photo("details/lch-2/01"),
    gallery: [{ photos: [photo("details/lch-2/02")] }],
  },
  "lch-4": {
    image: photo("details/lch-4/01"),
  },
  "calibrator": {
    image: photo("details/calibrator/01"),
    gallery: [{ photos: [photo("details/calibrator/02"), photo("details/calibrator/03"), photo("details/calibrator/04")] }],
  },
  "incline-conveyor": {
    image: photo("details/incline-conveyor/01"),
    gallery: [{ photos: [photo("details/incline-conveyor/02")] }],
  },
  "container-tipper": {
    image: photo("details/container-tipper/01"),
    gallery: [{ photos: [photo("details/container-tipper/02"), photo("details/container-tipper/03"), photo("details/container-tipper/04"), photo("details/container-tipper/05"), photo("details/container-tipper/06")] }],
  },
  "po-1": {
    image: photo("po-1/07"),
    gallery: [{ photos: [photo("po-1/04"), photo("po-1/05"), photo("po-1/06"), photo("po-1/03"), photo("po-1/01"), photo("po-1/02")] }],
    video: { rutubeId: "8f290071db4962ba1092d3f948bc0f1c", title: "Пост очистки овощей ПО-1. Инструкция по эксплуатации", poster: photo("po-1/03") },
  },
};
