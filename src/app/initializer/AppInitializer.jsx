import { lazy, Suspense, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { RouterProvider } from "react-router-dom";

import { useCurrentUser } from "../../features/auth/hooks/useCurrentUser";
import { setuser } from "../store/user/userSlice";
import { router } from "../router/route";

import { hasLoginMarker } from "../../shared/utils/authStorage";
import PageLoader from "../../shared/components/pageLoader";

const ChatSocketInitializer = lazy(
  () => import("../../features/chat/components/chatSocketInitializer"),
);

function AppInitializer() {
  const dispatch = useDispatch();

  const { data, isLoading } = useCurrentUser();
  const isLoggedIn = hasLoginMarker();
  const [startSocket, setStartSocket] = useState(false);

  useEffect(() => {
    if (data) {
      dispatch(setuser(data));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (!isLoggedIn || isLoading) return undefined;

    let idleCallbackId;
    let timeoutId;
    const start = () => setStartSocket(true);

    if ("requestIdleCallback" in window) {
      idleCallbackId = window.requestIdleCallback(start, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(start, 250);
    }

    return () => {
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback(idleCallbackId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [isLoggedIn, isLoading]);

  if (isLoggedIn && isLoading) {
    return <PageLoader />;
  }

  return (
    <>
      <RouterProvider router={router} />
      {startSocket && (
        <Suspense fallback={null}>
          <ChatSocketInitializer />
        </Suspense>
      )}
    </>
  );
}

export default AppInitializer;
