import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { MobileScreenWrapper } from "@/components/review-flow/MobileScreenWrapper";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useReviewStore } from "@/hooks/useReviewStore";

export const Route = createFileRoute("/r/$slug")({
  component: ReviewLayout,
});

function ReviewLayout() {
  const routerState = useRouterState();
  const locationKey = routerState.location.pathname;
  const { resetStore } = useReviewStore();

  // Reset the store when the user hits the root welcome screen of a business
  useEffect(() => {
    const parts = locationKey.split("/");
    const isBaseWelcomePath = parts.length === 3 && parts[1] === "r";
    if (isBaseWelcomePath) {
      resetStore();
    }
  }, [locationKey, resetStore]);

  return (
    <MobileScreenWrapper>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={locationKey}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="flex-1 flex flex-col w-full h-full"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </MobileScreenWrapper>
  );
}
