export const initialPartners = [
  {
    role: "Bride / Female Partner",
    description: "First native horoscope profile",
    name: "",
    date: "",
    time: "",
    place: "",
  },
  {
    role: "Groom / Male Partner",
    description: "Second native horoscope profile",
    name: "",
    date: "",
    time: "",
    place: "",
  },
];

export function readMatchingParam(params, key, fallback = "") {
  if (params instanceof URLSearchParams) {
    const value = params.get(key);
    return value?.trim() || fallback;
  }

  const value = params?.[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

export function buildMatchingQuery(partners) {
  const [bride, groom] = partners;

  return new URLSearchParams({
    brideName: bride.name.trim(),
    brideDate: bride.date,
    brideTime: bride.time,
    bridePlace: bride.place.trim(),
    groomName: groom.name.trim(),
    groomDate: groom.date,
    groomTime: groom.time,
    groomPlace: groom.place.trim(),
  }).toString();
}

export function getPartnersFromParams(params) {
  return initialPartners.map((partner, index) => {
    const prefix = index === 0 ? "bride" : "groom";

    return {
      ...partner,
      name: readMatchingParam(params, `${prefix}Name`, partner.name),
      date: readMatchingParam(params, `${prefix}Date`, partner.date),
      time: readMatchingParam(params, `${prefix}Time`, partner.time),
      place: readMatchingParam(params, `${prefix}Place`, partner.place),
    };
  });
}
