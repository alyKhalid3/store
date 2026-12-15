import { redirect } from "next/navigation";
import { products } from "@/lib/products";

// The home page is the product page now. Old product links land there.
export function generateStaticParams() {
  return [...products.map((p) => ({ slug: p.slug })), { slug: "smooth-intro-reel" }];
}

export default function ProductPage() {
  redirect("/");
}
