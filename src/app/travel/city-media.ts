// Photos for the city cards on /travel (Wikimedia Commons, cropped to 1200 × 760 and compressed).
// Keep artist, licence and source: the credit line on every card is required by the licences.

export interface CityMedia {
    photo: string;
    alt: string;
    /** CSS object-position, when the centre crop is not the best one */
    position?: string;
    artist: string;
    license: string;
    licenseUrl: string;
    source: string;
    /** small square photo of the local dish */
    dishPhoto?: string;
}

export const CITY_MEDIA: Record<string, CityMedia> = {
    "Hanoi": {
        photo: "/images/travel/cities/hanoi.webp",
        alt: "Turtle Tower on Hoàn Kiếm Lake in Hanoi",
        artist: "Richard Mortel",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0",
        source: "https://commons.wikimedia.org/wiki/File:Thap_Rua_(Tottoise)_Tower,_Hoan_Kiem_Lake,_Hanoi_(2)_(38465802112).jpg",
        dishPhoto: "/images/travel/dishes/pho-bo-ha-noi.webp",
    },
    "Sapa": {
        photo: "/images/travel/cities/sapa.webp",
        alt: "Terraced rice fields near Sa Pa",
        artist: "Pedro Alonso",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0",
        source: "https://commons.wikimedia.org/wiki/File:Terraced_fields_Sa_Pa_1.jpg",
        dishPhoto: "/images/travel/dishes/trau-gac-bep.webp",
    },
    "Hạ Long Bay": {
        photo: "/images/travel/cities/halong.webp",
        alt: "Boats between the limestone islands of Hạ Long Bay, seen from Titov Island",
        artist: "Andre Hospers",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Halong_Bay_Titov_island_(19630).jpg",
    },
    "Ninh Bình": {
        photo: "/images/travel/cities/ninhbinh.webp",
        alt: "A rowing boat below the cliffs of Tràng An, Ninh Bình",
        artist: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Trang_An_Landscape_Complex,_Ninh_Binh_Province,_Vietnam,_20240202_1433_5283.jpg",
        position: "center 90%",
    },
    "Huế": {
        photo: "/images/travel/cities/hue.webp",
        alt: "The Ngọ Môn gate of the Imperial City in Huế",
        artist: "CEphoto, Uwe Aranas",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        source: "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Citadel-of-Hu%E1%BA%BF-01.jpg",
        dishPhoto: "/images/travel/dishes/hue-spicy-beef-noodle-soup.webp",
    },
    "Hội An": {
        photo: "/images/travel/cities/hoian.webp",
        alt: "Lanterns over a street in Hội An in the evening",
        artist: "Christophe95",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Lanterns_in_Hoi_An_3.jpg",
        dishPhoto: "/images/travel/dishes/cao-lau.webp",
    },
    "Đà Nẵng": {
        photo: "/images/travel/cities/danang.webp",
        alt: "The Dragon Bridge in Đà Nẵng",
        artist: "Kuroczynski",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Da_Nang_Dragon_Bridge_2020_IMG_4019.jpg",
        dishPhoto: "/images/travel/dishes/mi-quang.webp",
    },
    "Phú Yên": {
        photo: "/images/travel/cities/phuyen.webp",
        alt: "Basalt columns at Gành Đá Đĩa, Phú Yên",
        artist: "Prince Roy",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0",
        source: "https://commons.wikimedia.org/wiki/File:Ghenh_Da_Dia_04.jpg",
        dishPhoto: "/images/travel/dishes/banh-canh-he.webp",
    },
    "Quy Nhơn": {
        photo: "/images/travel/cities/quynhon.webp",
        alt: "Fishing boats at Nhơn Lý near Quy Nhơn",
        artist: "Pulencio",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0",
        source: "https://commons.wikimedia.org/wiki/File:Nhon_Ly,_Quy_Nhon,_Vietnam_(53001404016).jpg",
    },
    "Ho Chi Minh City": {
        photo: "/images/travel/cities/hcmc.webp",
        alt: "Ho Chi Minh City at night",
        artist: "Jim 陳",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
        source: "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_Skyline_(night).jpg",
        dishPhoto: "/images/travel/dishes/com-tam.webp",
    },
    "Mekong Delta": {
        photo: "/images/travel/cities/mekong.webp",
        alt: "Boats with pineapples at Cái Răng floating market, Cần Thơ",
        artist: "Christophe95",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Cai_Rang_Floating_Market_5.jpg",
        dishPhoto: "/images/travel/dishes/canh-chua-ca-loc.webp",
    },
    "Phú Quốc": {
        photo: "/images/travel/cities/phuquoc.webp",
        alt: "Sao Beach on Phú Quốc",
        artist: "Trantuonglam",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
        source: "https://commons.wikimedia.org/wiki/File:Bai-sao-phu-quoc-tuonglamphotos.jpg",
    },
    "Đà Lạt": {
        photo: "/images/travel/cities/dalat.webp",
        alt: "Xuân Hương Lake in Đà Lạt",
        artist: "Le Anh Tuan",
        license: "Public domain",
        licenseUrl: "",
        source: "https://commons.wikimedia.org/wiki/File:Xuan_Huong_Lake_in_Da_Lat_(28219543381).jpg",
        position: "center 90%",
    },
    "Vũng Tàu": {
        photo: "/images/travel/cities/vungtau.webp",
        alt: "Fishing boats on Front Beach in Vũng Tàu",
        artist: "trungydang",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0",
        source: "https://commons.wikimedia.org/wiki/File:V%C5%A9ng_T%C3%A0u,_Ba_Ria_-_Vung_Tau,_Vietnam_-_panoramio_(2).jpg",
        dishPhoto: "/images/travel/dishes/banh-khot.webp",
    },
};
