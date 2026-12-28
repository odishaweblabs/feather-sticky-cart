import { Form, useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  const storeSlug = session.shop.replace(".myshopify.com", "");
  const isDevStore = session.shop.includes("demo") || session.shop.includes("dev");

  const { hasActivePayment } = await billing.check({
    plans: ["Pro Plan"],
    isTest: isDevStore,
  });

  return {
    shop: session.shop,
    hasActivePayment,
    themeEditorUrl:
      "https://admin." +
      "shopify.com" +
      "/store/" +
      storeSlug +
      "/themes/current/editor?context=apps",
  };
};

export const action = async ({ request }) => {
  const { billing, session } = await authenticate.admin(request);
  const storeSlug = session.shop.replace(".myshopify.com", "");
  const isDevStore = session.shop.includes("demo") || session.shop.includes("dev");

  await billing.request({
    plan: "Pro Plan",
    isTest: isDevStore,
    returnUrl:
      "https://admin." +
      "shopify.com" +
      "/store/" +
      storeSlug +
      "/apps/feather-sticky-cart",
  });

  return null;
};

export default function Index() {
  const { shop, hasActivePayment, themeEditorUrl } = useLoaderData();

  return (
    <s-page heading="Feather Sticky Add-to-Cart">
      <s-section heading="1. Enable Sticky Add-to-Cart Bar">
        <s-paragraph>
          Boost mobile and desktop conversions with a sleek sticky add-to-cart
          bar that appears as shoppers scroll down your product pages.
        </s-paragraph>

        <s-unordered-list>
          <s-list-item>
            <strong>Step 1:</strong> Click <strong>Open Theme Editor</strong>{" "}
            below to jump directly to your theme&apos;s App Embeds panel.
          </s-list-item>
          <s-list-item>
            <strong>Step 2:</strong> Toggle{" "}
            <strong>Sticky Add to Cart Bar</strong> ON in the left sidebar.
          </s-list-item>
          <s-list-item>
            <strong>Step 3:</strong> Customize your button text, bar position
            (top or bottom), and colors, then click <strong>Save</strong>.
          </s-list-item>
        </s-unordered-list>

        <s-button variant="primary" href={themeEditorUrl} target="_blank">
          Open Theme Editor
        </s-button>
      </s-section>

      <s-section slot="aside" heading="Subscription & Status">
        <s-paragraph>
          <strong>Connected Store:</strong> {shop}
        </s-paragraph>
        <s-paragraph>
          <strong>Plan:</strong>{" "}
          {hasActivePayment
            ? "Pro Plan Active ($6.99/mo)"
            : "7-Day Free Trial -> $6.99/mo"}
        </s-paragraph>

        {!hasActivePayment && (
          <Form method="post">
            <s-button type="submit" variant="primary">
              Start 7-Day Free Trial
            </s-button>
          </Form>
        )}
      </s-section>
    </s-page>
  );
}
