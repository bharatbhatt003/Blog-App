export const getSafeImageUrl = (url) => {
  if (!url || typeof url !== "string") {
    return "https://images.pexels.com/photos/3130810/pexels-photo-3130810.jpeg";
  }

  const trimmed = url.trim();

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch (e) {
    // Invalid URL like "asdfasdf" or "asdfasdfhttps://..."
  }

  return "https://images.pexels.com/photos/3130810/pexels-photo-3130810.jpeg";
};
