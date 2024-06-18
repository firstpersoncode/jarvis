import useSessionStore from "@/store/session";
import debounce from "lodash.debounce";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";

export function useAuthentication() {
  const [isReady, setIsReady] = useState(false);
  const { replace } = useRouter();
  const createRedirector = useCallback(
    (pathname) =>
      debounce(() => {
        replace({ pathname, query: "origin=" + encodeURIComponent(window.location.href) });
      }, 5),
    [replace]
  );

  const { user, fetched } = useSessionStore();

  useEffect(() => {
    const redirector = createRedirector("/session");
    if (fetched && !user) redirector();
    setIsReady(true);
    return () => {
      setIsReady(false);
      redirector.cancel();
    };
  }, [user, fetched, createRedirector]);

  return isReady;
}
