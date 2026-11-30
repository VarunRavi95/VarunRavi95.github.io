const searchDemo = document.querySelector("#search-demo");
const searchForm = document.querySelector("#listing-search");
const query = document.querySelector("#query");
const searchButton = searchForm.querySelector("button");
const statusMessage = document.querySelector("#search-status");
const results = document.querySelector("#recommendations");

if (window.location.origin === "http://localhost:3000") {
  searchDemo.hidden = false;
  searchForm.addEventListener("submit", searchListings);
}

async function searchListings(event) {
  event.preventDefault();
  if (searchButton.disabled) return;

  const text = query.value.trim();
  if (!text) {
    statusMessage.textContent = "Enter a property search.";
    query.focus();
    return;
  }

  searchButton.disabled = true;
  statusMessage.textContent = "Searching listings…";
  results.replaceChildren();

  try {
    const response = await fetch("http://127.0.0.1:5000/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: text }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Search request failed");

    const listings = await response.json();
    if (!Array.isArray(listings)) throw new Error("Invalid listing response");

    results.replaceChildren(...listings.map(listingCard));
    const noun = listings.length === 1 ? "listing" : "listings";
    statusMessage.textContent =
      listings.length === 0 ? "No matching listings." : `${listings.length} ${noun} found.`;
  } catch {
    statusMessage.textContent = "Search could not finish. Check that Flask is running on port 5000, then try again.";
  } finally {
    searchButton.disabled = false;
  }
}

function listingCard(listing) {
  const card = document.createElement("li");
  card.className = "project-card";

  const heading = document.createElement("h3");
  heading.textContent = listing.name || "Property listing";
  card.append(heading);

  const pictureUrl = webUrl(listing.picture_url);
  if (pictureUrl) {
    const image = document.createElement("img");
    image.src = pictureUrl;
    image.alt = "Property photo";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    card.append(image);
  }

  const neighborhood = document.createElement("p");
  neighborhood.textContent = listing.neighbourhood || "Neighborhood unavailable";
  const description = document.createElement("p");
  description.textContent = listing.description || "Description unavailable";
  card.append(neighborhood, description);

  const listingUrl = webUrl(listing.listing_url);
  if (listingUrl) {
    const link = document.createElement("a");
    link.href = listingUrl;
    link.textContent = "View listing";
    card.append(link);
  }

  return card;
}

function webUrl(value) {
  if (typeof value !== "string" || !URL.canParse(value)) return null;

  const url = new URL(value);
  return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
}
