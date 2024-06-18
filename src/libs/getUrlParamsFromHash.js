export function getUrlParamsFromHash() {
  let url = {};
  if (typeof window !== "undefined") {
    const hash = window.location.hash.substring(1);

    url = hash.split("&").reduce(function (res, item) {
      var parts = item.split("=");
      res[parts[0]] = parts[1];
      return res;
    }, {});
  }

  return url;
}

export default getUrlParamsFromHash;
