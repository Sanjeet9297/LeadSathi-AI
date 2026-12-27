"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <div className="fallback"><h1>Something went wrong</h1><p>Please try loading this page again.</p>
    <button className="primary-button" onClick={reset}>Try again</button></div>;
}
