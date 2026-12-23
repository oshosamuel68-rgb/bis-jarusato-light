// Small helpers used by both pages.
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text; // textContent keeps typed code from running
  return n;
}

// Talk to our server. With no body it gets the list; with a body it sends something.
async function api(body) {
  let res;
  try {
    res = await fetch("/api/reports", body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : undefined);
  } catch { throw new Error("Could not connect. Check your internet and try again."); }
  const data = await res.json().catch(() => ({ error: "The server did not answer properly. Try again." }));
  if (!res.ok || data.error) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

const WORDS = { 5: "Danger", 4: "High", 3: "Medium", 2: "Low", 1: "Very low" };

// Draw one report.
function card(r) {
  const c = el("article", "card"), top = el("div", "top");
  top.append(r.urgency
    ? el("span", "score u" + r.urgency, `Urgency ${r.urgency} of 5: ${WORDS[r.urgency]}`)
    : el("span", "score", "Waiting for the AI"));
  if (r.sample) top.append(el("span", "sample", "SAMPLE, not a real report"));
  c.append(top, el("h3", "", r.summary || r.problem));
  if (r.summary) c.append(el("p", "", "Report: " + r.problem));
  c.append(el("p", "meta", r.place + (r.time ? ", " + new Date(r.time).toLocaleString([], { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "")));
  if (r.reason) c.append(el("p", "", "Why this score: " + r.reason));
  if (r.action) c.append(el("p", "", "What to do: " + r.action));
  return c;
}
