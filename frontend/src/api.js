const BASE = "/api";

export async function scanResume({ file, jobTitle, jobDescription }) {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("jobTitle", jobTitle || "");
  formData.append("jobDescription", jobDescription || "");

  const res = await fetch(`${BASE}/scan`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Scan failed.");
  return data;
}

export async function fetchHistory() {
  const res = await fetch(`${BASE}/history`);
  if (!res.ok) return [];
  return res.json();
}
