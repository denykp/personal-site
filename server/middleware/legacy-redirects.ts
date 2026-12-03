export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname;
  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    // Keep raw path when percent-encoding is malformed
  }

  if (decoded === "/files/Resume - Deny Kristianto Pamuji.pdf") {
    return sendRedirect(event, "/files/resume-deny-kristianto-pamuji.pdf", 301);
  }
});
