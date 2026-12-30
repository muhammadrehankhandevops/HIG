/* Always the author's time zone (Hig lives in Tallahassee), so every visitor sees the same day. */
const timeZone = "America/New_York";
const long = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone });
const short = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone });

export const formatDate = (iso: string) => long.format(new Date(iso));
export const formatShortDate = (iso: string) => short.format(new Date(iso));
