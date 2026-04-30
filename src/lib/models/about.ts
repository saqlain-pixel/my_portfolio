export type AboutPayload = {
  company_name: string;
  description: string;
  mission: string;
  vision: string;
  image_url: string;
};

export type AboutDocument = AboutPayload & {
  id: string;
  updated_at: string;
};

export function validateAboutPayload(payload: Partial<AboutPayload>) {
  const requiredFields: (keyof AboutPayload)[] = [
    "company_name",
    "description",
    "mission",
    "vision",
    "image_url",
  ];

  const missing = requiredFields.filter((field) => {
    const value = payload[field];
    return typeof value !== "string" || value.trim() === "";
  });

  return {
    valid: missing.length === 0,
    missing,
  };
}
