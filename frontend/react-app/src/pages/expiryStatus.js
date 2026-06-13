export const getExpiryStatus = (expiryTime) => {
  if (!expiryTime) return null;

  const now = new Date();
  const expiry = new Date(expiryTime);

  const diffHours = (expiry - now) / (1000 * 60 * 60);

  if (diffHours < 0) return "EXPIRED";
  if (diffHours <= 24) return "NEAR_EXPIRY";
  return "SAFE";
};