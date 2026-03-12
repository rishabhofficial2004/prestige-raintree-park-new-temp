"use client";

import { usePathname, useSearchParams } from "next/navigation";
import ReactGA from "react-ga4";
import { useEffect, useRef } from "react";

const GA_MEASUREMENT_ID = "G-01FEXL28CR";

const AnalyticsProvider = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialized = useRef(false);

  useEffect(() => {
    if (!isInitialized.current && GA_MEASUREMENT_ID) {
      ReactGA.initialize(GA_MEASUREMENT_ID, {
        gtagOptions: {
          send_page_view: false,
        },
      });
      isInitialized.current = true;
    }
  }, []);

  useEffect(() => {
    if (isInitialized.current) {
      const search = searchParams.toString();
      const url = pathname + (search ? `?${search}` : "");
      ReactGA.send({
        hitType: "pageview",
        page: url,
        title: document.title,
      });
    }
  }, [pathname, searchParams]);

  return null;
};

export default AnalyticsProvider;
