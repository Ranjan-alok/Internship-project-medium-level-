const readInt = (key, fallback, min, max) => {
  const value = Number(import.meta.env[key]);
  return Number.isInteger(value) && value >= min && value <= max ? value : fallback;
};

// VITE_ variables are public and bundled into browser code. Never put secrets here.
export const appConfig = Object.freeze({
  hospitalName: import.meta.env.VITE_HOSPITAL_NAME || "CarePoint Hospital",
  maxNameLength: readInt("VITE_MAX_NAME_LENGTH", 80, 1, 120),
  maxMessageLength: readInt("VITE_MAX_MESSAGE_LENGTH", 300, 0, 500),
  minPhoneDigits: readInt("VITE_MIN_PHONE_DIGITS", 10, 1, 15),
  maxPhoneDigits: readInt("VITE_MAX_PHONE_DIGITS", 15, 1, 20),
});
