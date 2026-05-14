export type ObjectType = 'new_building' | 'partial_renovation' | 'full_renovation' | 'house';

export type ServiceType = 
  | 'leveling' 
  | 'electrical' 
  | 'plumbing' 
  | 'painting' 
  | 'ceilings' 
  | 'tiling';

export type UnderfloorHeatingLocation = 
  | 'hallway' 
  | 'shower' 
  | 'toilet' 
  | 'kitchen' 
  | 'balcony' 
  | 'none';

export interface RenovationData {
  objectType?: ObjectType;
  rooms: number;
  area: number;
  services: ServiceType[];
  floor: number;
  hasElevator: boolean;
  underfloorHeating: UnderfloorHeatingLocation[];
  windowsToReplace: number;
  convertBathToShower: boolean;
}

export const OBJECT_TYPES: { id: ObjectType; title: string; subtitle: string; image: string }[] = [
  {
    id: 'new_building',
    title: 'Новостройка',
    subtitle: 'Черновая, без отделки',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRpO5zkfY_RnoSq5JthLZM3LdJHFyJrcs7tS_n6If5kkWH5Aq7toyI6GJCJnKE_ikKNsSwwfB0WYCzarB10W3ce-fiFvbVvZe4icQGA-6pdiQPp9zdrhWTYmkbAlZS2NjFDQl4JNSnnEAiwMmXRoCeMpPpDbJ9njS0Apq2CC2Ym6Nks2K-o5lQbyagv6uOtg5cKIfLHAAICR8NdlJkpM2NInkEWNsdJctWGX6d2DI7uy3MUkev4zjjrs_M3LWH4g0U2KWKyOMqGng'
  },
  {
    id: 'partial_renovation',
    title: 'Вторичка частичная',
    subtitle: 'Освежить, заменить отдельное',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRpO5zkfY_RnoSq5JthLZM3LdJHFyJrcs7tS_n6If5kkWH5Aq7toyI6GJCJnKE_ikKNsSwwfB0WYCzarB10W3ce-fiFvbVvZe4icQGA-6pdiQPp9zdrhWTYmkbAlZS2NjFDQl4JNSnnEAiwMmXRoCeMpPpDbJ9njS0Apq2CC2Ym6Nks2K-o5lQbyagv6uOtg5cKIfLHAAICR8NdlJkpM2NInkEWNsdJctWGX6d2DI7uy3MUkev4zjjrs_M3LWH4g0U2KWKyOMqGng'
  },
  {
    id: 'full_renovation',
    title: 'Вторичка капитальная',
    subtitle: 'Всё с нуля, полный снос',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRpO5zkfY_RnoSq5JthLZM3LdJHFyJrcs7tS_n6If5kkWH5Aq7toyI6GJCJnKE_ikKNsSwwfB0WYCzarB10W3ce-fiFvbVvZe4icQGA-6pdiQPp9zdrhWTYmkbAlZS2NjFDQl4JNSnnEAiwMmXRoCeMpPpDbJ9njS0Apq2CC2Ym6Nks2K-o5lQbyagv6uOtg5cKIfLHAAICR8NdlJkpM2NInkEWNsdJctWGX6d2DI7uy3MUkev4zjjrs_M3LWH4g0U2KWKyOMqGng'
  },
  {
    id: 'house',
    title: 'Частный дом',
    subtitle: 'Дом или коттедж',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRpO5zkfY_RnoSq5JthLZM3LdJHFyJrcs7tS_n6If5kkWH5Aq7toyI6GJCJnKE_ikKNsSwwfB0WYCzarB10W3ce-fiFvbVvZe4icQGA-6pdiQPp9zdrhWTYmkbAlZS2NjFDQl4JNSnnEAiwMmXRoCeMpPpDbJ9njS0Apq2CC2Ym6Nks2K-o5lQbyagv6uOtg5cKIfLHAAICR8NdlJkpM2NInkEWNsdJctWGX6d2DI7uy3MUkev4zjjrs_M3LWH4g0U2KWKyOMqGng'
  }
];

export const ROOM_OPTIONS = [
  { id: 1, label: '1 комната', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY1CN_ZxDa1b_XWA4K5D8wNFR0WKZ-yMViqxe50I49OpjK5d1ja4BdgtK1DSv89r4MBSlBy6BlbV2tinUZhV5FkXO1B3UOY4wQbEr8sewBd14mCr14Dm5mo-d5HISoPnjv7JEYf2orJqmeYyD1PcL20oKDl4nC5BpRxuKlBUd-ZkJRiL8c1eRjx_2B39iKDgO40YChF-7xvhpwikwuFMzYc9UggHAWO6Rk6c27XvCUWaWs3pYHOtKmMaqDYckfWgZVMaYGFqmxJps' },
  { id: 2, label: '2 комнаты', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY1CN_ZxDa1b_XWA4K5D8wNFR0WKZ-yMViqxe50I49OpjK5d1ja4BdgtK1DSv89r4MBSlBy6BlbV2tinUZhV5FkXO1B3UOY4wQbEr8sewBd14mCr14Dm5mo-d5HISoPnjv7JEYf2orJqmeYyD1PcL20oKDl4nC5BpRxuKlBUd-ZkJRiL8c1eRjx_2B39iKDgO40YChF-7xvhpwikwuFMzYc9UggHAWO6Rk6c27XvCUWaWs3pYHOtKmMaqDYckfWgZVMaYGFqmxJps' },
  { id: 3, label: '3 комнаты', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY1CN_ZxDa1b_XWA4K5D8wNFR0WKZ-yMViqxe50I49OpjK5d1ja4BdgtK1DSv89r4MBSlBy6BlbV2tinUZhV5FkXO1B3UOY4wQbEr8sewBd14mCr14Dm5mo-d5HISoPnjv7JEYf2orJqmeYyD1PcL20oKDl4nC5BpRxuKlBUd-ZkJRiL8c1eRjx_2B39iKDgO40YChF-7xvhpwikwuFMzYc9UggHAWO6Rk6c27XvCUWaWs3pYHOtKmMaqDYckfWgZVMaYGFqmxJps' },
  { id: 4, label: '4+ комнаты', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY1CN_ZxDa1b_XWA4K5D8wNFR0WKZ-yMViqxe50I49OpjK5d1ja4BdgtK1DSv89r4MBSlBy6BlbV2tinUZhV5FkXO1B3UOY4wQbEr8sewBd14mCr14Dm5mo-d5HISoPnjv7JEYf2orJqmeYyD1PcL20oKDl4nC5BpRxuKlBUd-ZkJRiL8c1eRjx_2B39iKDgO40YChF-7xvhpwikwuFMzYc9UggHAWO6Rk6c27XvCUWaWs3pYHOtKmMaqDYckfWgZVMaYGFqmxJps' }
];

export const SERVICE_OPTIONS: { id: ServiceType; label: string; image: string }[] = [
  { id: 'leveling', label: 'Выравнивание стен и полов', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUt0R05KA0r1LjugLarBY00KmEqMiVJbxnEV6-Ct2jCDjyP6h8jWn0JRbwLbZqNMP6qxU7CVvtccmHPPLSKD3oWj65dgyTmpExvZNVg-zZ12n9lzAJfzB8pVzIN87QhhpUoPKuFtQQ_WuOf9QA8gvQe7hfGQf8jxH1u7lGOeHOPrDN3rCvAAHBvHWvUcEqSWyJk9Qnp6KmU98K4igQ6H335dKD7r5MGHY1svINSGeBRwevyCvOVnwJNs-j7VLu0d895uIta-RgxeA' },
  { id: 'electrical', label: 'Электромонтаж', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe7jPFyusc9jamFzfW67_0Pg3ol6XndzukR6dPlbk8sc-5_hKJpqM-BCd903H87qyULTB787r4sqbMGAsbCHL460WFB6vONljlSAe21Rb2YYFNsOpg9ohDvi7ksEGXQpMEQpzq8-DZ2OpBlMsDt7WGQxzGo-TuEJ0WLf8PDoh1kbMMsdCC8NC-kIaQY65emQ6MRaHcHgQ0YgyEpr06YMjCaf9zGIN63f49wE1YGBFA_sekT-tQJqYZRb2kNPwzRCfc7f_V23ZLeUQ' },
  { id: 'plumbing', label: 'Сантехника', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALjsKadoVShSyoAkBAvW20oiyI9evI8fDszudQY8m_h-hRGIR8NgyF2huaVUdDnt6UjEoS0P0G6YsWK3RzvWPfbZ5HDAAlck4L2E8mET0Vpd6g625dW_eC_r29CI_SsLR1Hdy2w8kubwV0tpQPQoFv0fNVE4udbTakc83GgZPIUXGJzKklpPkoCdx6_eTyaF-_Dh1ggXJDDVjS5QbAcXy3qqfVQyFJF_9WBP0FuvIonfQMyqDqJA_Ljn4BzgTYhxlsUhRGz7J8axk' },
  { id: 'painting', label: 'Покраска / обои', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3g2h4HApMF-Vm79CXoYJGDVQVCqQa49WYm-YvoXJk0k-Ve6gQdvVPntJtJJIpprbIcpsFbqFdVxfWYEskCgbLfFIqwy30K61po7suSxNfI6gTVNOGRnxIcdY848xD6WpsNbP6t5ak-AiwpuDpTCODdcqbbTrs3HLYNzZRhVXFZ8W1G7UBRD4VuIpV9pyFJTi9dBD1P3SHKPcASbsGMQ9UwKv6vy7uyZ55gFEjxE04ail94GSiVk8XZM3r6DcqNczFQchotw_NfM' },
  { id: 'ceilings', label: 'Натяжные потолки', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2l77-jycbjWkFpuG9Ep6Nry5UaqrWpxgkwP_X1HdG-V2FVbgQJgSLiz0odyy426dX7BRQ9KwAvavO2-NHIRm8Mg-6SKOye3o1Pdy45rwMVjDVNx5L1NHhgar4aMVfgeGXRxMT2xtzRdvS27k6I2IBhv97YwDz4SydrPGJPfuNneUlmJmQ3-uqoEJ4ZNeYJjcKbz87KYBpiNhQwmhq8lgnrud7gLEqLmZV1IpkbmgmTnKt7tKtGsZ8JVSy21JqoAA_ArHTBe9Djd4' },
  { id: 'tiling', label: 'Плитка в санузле', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZNfq6WwFcDfFBpOnfOjtsH-bQ1QQcW9Ag6UX9cdEahLLqhZKv3HdYsncPRbin1bzBL3_kAuoYMk4zUXWJaGbgIrvuO938GqB_ca_NkopCzzn_FGXVp2JR1y6TNBn5GRPXb-Ak4Hxcy_RMFlCGhLACn0XUpgLoPCeqK7TFfszcFGkU-JGHv-6IlbnB_4dd6FcWwEYR5Hec5u_PrBkwBZBcWoP7NXlUVcRlFVQrTlA5qz4Un_HKBGOXhOAgBWhSoE0_Lv1Xf8-5r-U' }
];

export const HEATING_OPTIONS: { id: UnderfloorHeatingLocation; label: string; image?: string; isDismiss?: boolean }[] = [
  { id: 'hallway', label: 'Прихожая', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGx3QquqdjqEELUzQFavuSJvfzpfGykuAmKQgx6D5biFjgaGohoXyG4BMf5UNmvzuS4WkIFPecf80oqwNlDBrYNoC9Oa2RnGHNi6HDeT2kmy1pbVO1-S9qfyIYgv-lmUCjoOBf_88R8Pr44uGAxyjCYhI8EqYP5WwlQWIqNsSqyOVMU8ofXOwc6Qc36dIIIbrF3i1VjdoWAgXG2-SNwNPGbH87mIttSgDABT84CNkEHli-YjFf8G7r8GZxg9KE5PwBNDKs6CJ8DNY' },
  { id: 'shower', label: 'Душевая', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGx3QquqdjqEELUzQFavuSJvfzpfGykuAmKQgx6D5biFjgaGohoXyG4BMf5UNmvzuS4WkIFPecf80oqwNlDBrYNoC9Oa2RnGHNi6HDeT2kmy1pbVO1-S9qfyIYgv-lmUCjoOBf_88R8Pr44uGAxyjCYhI8EqYP5WwlQWIqNsSqyOVMU8ofXOwc6Qc36dIIIbrF3i1VjdoWAgXG2-SNwNPGbH87mIttSgDABT84CNkEHli-YjFf8G7r8GZxg9KE5PwBNDKs6CJ8DNY' },
  { id: 'toilet', label: 'Туалет', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGx3QquqdjqEELUzQFavuSJvfzpfGykuAmKQgx6D5biFjgaGohoXyG4BMf5UNmvzuS4WkIFPecf80oqwNlDBrYNoC9Oa2RnGHNi6HDeT2kmy1pbVO1-S9qfyIYgv-lmUCjoOBf_88R8Pr44uGAxyjCYhI8EqYP5WwlQWIqNsSqyOVMU8ofXOwc6Qc36dIIIbrF3i1VjdoWAgXG2-SNwNPGbH87mIttSgDABT84CNkEHli-YjFf8G7r8GZxg9KE5PwBNDKs6CJ8DNY' },
  { id: 'kitchen', label: 'Кухня', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGx3QquqdjqEELUzQFavuSJvfzpfGykuAmKQgx6D5biFjgaGohoXyG4BMf5UNmvzuS4WkIFPecf80oqwNlDBrYNoC9Oa2RnGHNi6HDeT2kmy1pbVO1-S9qfyIYgv-lmUCjoOBf_88R8Pr44uGAxyjCYhI8EqYP5WwlQWIqNsSqyOVMU8ofXOwc6Qc36dIIIbrF3i1VjdoWAgXG2-SNwNPGbH87mIttSgDABT84CNkEHli-YjFf8G7r8GZxg9KE5PwBNDKs6CJ8DNY' },
  { id: 'balcony', label: 'Балкон', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGx3QquqdjqEELUzQFavuSJvfzpfGykuAmKQgx6D5biFjgaGohoXyG4BMf5UNmvzuS4WkIFPecf80oqwNlDBrYNoC9Oa2RnGHNi6HDeT2kmy1pbVO1-S9qfyIYgv-lmUCjoOBf_88R8Pr44uGAxyjCYhI8EqYP5WwlQWIqNsSqyOVMU8ofXOwc6Qc36dIIIbrF3i1VjdoWAgXG2-SNwNPGbH87mIttSgDABT84CNkEHli-YjFf8G7r8GZxg9KE5PwBNDKs6CJ8DNY' },
  { id: 'none', label: 'Не нужен', isDismiss: true }
];
