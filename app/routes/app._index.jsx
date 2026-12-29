import { useLoaderData } from "react-router";
import { authenticate, PRO_PLAN } from "../shopify.server";

export const loader = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  const { hasActivePayment } = await billing.check({
    plans: [PRO_PLAN],
    isTest: false,
  });
  const storeHandle = session.shop.replace(".myshopify.com", "");
  const pricingPath = ["", "store", storeHandle, "charges", "feather-sticky-cart", "pricing_plans"].join("/");
  const pricingUrl = `https://admin.shopify.com${pricingPath}`;
  return { hasActivePayment, pricingUrl };
};

export default function Index() {
  const { hasActivePayment, pricingUrl } = useLoaderData();

  return (
    <s-page heading="Feather Sticky Add-to-Cart">
      <s-section heading="1. Enable Sticky Add-to-Cart Bar">
        <s-paragraph>
          Boost mobile and desktop conversions with a sleek sticky add-to-cart bar that appears as shoppers scroll down your product pages.
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>Step 1: Click Open Theme Editor below to jump directly to your theme&apos;s App Embeds panel.</s-list-item>
          <s-list-item>Step 2: Toggle Sticky Add to Cart Bar ON in the left sidebar.</s-list-item>
          <s-list-item>Step 3: Customize your button text, bar position (top or bottom), and colors, then click Save.</s-list-item>
        </s-unordered-list>
        <s-button
          variant="primary"
          href="shopify://admin/themes/current/editor?context=apps"
          target="_top"
        >
          Open Theme Editor
        </s-button>
      </s-section>

      <s-section heading="Subscription & Status">
        <s-paragraph>
          {hasActivePayment
            ? "Plan: Pro Plan ($6.99/mo) — Active"
            : "Plan: 7-Day Free Trial -> $6.99/mo"}
        </s-paragraph>
        {!hasActivePayment && (
          <s-button
            variant="primary"
            onClick={() => window.open(pricingUrl, "_top")}
          >
            Start 7-Day Free Trial
          </s-button>
        )}
      </s-section>
    </s-page>
  );
}
