"use server";

import { Star } from "lucide-react";

type GoogleReview = {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
};

export default async function GoogleReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  const writeReviewUrl = process.env.GOOGLE_WRITE_REVIEW_URL ||
    (placeId ? `https://search.google.com/local/writereview?placeid=${placeId}` : "");
  let rating: number | null = null;
  let totalReviews: number | null = null;
  let reviews: GoogleReview[] = [];
  let mapsUrl = placeId ? `https://www.google.com/maps/search/?api=1&query=Google&query_place_id=${placeId}` : "";

  if (apiKey && placeId) {
    try {
      const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews,googleMapsUri"
        },
        cache: "no-store"
      });
      if (response.ok) {
        const place = await response.json();
        rating = typeof place.rating === "number" ? place.rating : null;
        totalReviews = typeof place.userRatingCount === "number" ? place.userRatingCount : null;
        reviews = Array.isArray(place.reviews) ? place.reviews.slice(0, 9) : [];
        mapsUrl = place.googleMapsUri || mapsUrl;
      }
    } catch {
      // Keep the honest setup state visible if Google's service is temporarily unavailable.
    }
  }

  return <section className="google-reviews-page" aria-label="Google customer reviews">
    <div className="google-rating-panel">
      <div className="google-rating-brand">
        <div className="google-rating-g" aria-hidden="true">G</div>
        <div>
          <div className="google-rating-number">{rating !== null ? rating.toFixed(1) : "Google"}</div>
          <div className="google-rating-stars" aria-label={rating !== null ? `${rating} out of 5 stars` : "Google reviews"}>{rating !== null ? "★★★★★" : "Customer reviews"}</div>
          <div className="google-rating-meta">{totalReviews !== null ? `Based on ${totalReviews.toLocaleString()} Google reviews` : "Live Google rating appears after the business profile is connected."}</div>
        </div>
      </div>
      <div className="google-review-actions">
        {writeReviewUrl ? <a className="button button-blue" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">WRITE A GOOGLE REVIEW <Star size={16}/></a> : <span className="google-rating-meta">Add GOOGLE_PLACE_ID or GOOGLE_WRITE_REVIEW_URL to enable review submissions.</span>}
        {mapsUrl ? <a className="button button-dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">VIEW ON GOOGLE</a> : null}
      </div>
    </div>
    {reviews.length ? <div className="google-review-list">
      {reviews.map((review, index) => {
        const author = review.authorAttribution?.displayName || "Google user";
        const stars = Math.max(0, Math.min(5, Math.round(review.rating || 0)));
        return <article className="google-review-card" key={review.name || `${author}-${index}`}>
          <div className="google-review-card-top">
            <div className="google-review-avatar">{author.charAt(0).toUpperCase()}</div>
            <div><div className="google-review-author">{author}</div><div className="google-review-date">{review.relativePublishTimeDescription || "Google review"}</div></div>
          </div>
          <div className="google-rating-stars" aria-label={`${stars} out of 5 stars`}>{"★".repeat(stars)}{"☆".repeat(5-stars)}</div>
          {review.text?.text ? <p>{review.text.text}</p> : <p>This customer left a Google rating.</p>}
        </article>;
      })}
    </div> : <div className="google-review-empty">
      <h2>Real customer reviews will appear here</h2>
      <p>Connect this demo to the plumbing company’s verified Google Business Profile to show its actual star rating, review count and customer feedback. No sample reviews or made-up ratings are displayed.</p>
    </div>}
  </section>;
}
