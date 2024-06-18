export function getUrlParams() {
  
  let url = { search: "" };
  if (typeof window !== "undefined") {
    url = new URL(window.location.href);
  }

  return new URLSearchParams(url.search);
}

export default getUrlParams;
