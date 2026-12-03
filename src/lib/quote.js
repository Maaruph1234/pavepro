import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/*
  Opens the Contact page with a product pre-selected in the enquiry form.
  Usage: const requestQuote = useRequestQuote(); requestQuote("Gravel");
*/
export function useRequestQuote() {
  const navigate = useNavigate();
  return useCallback(
    (productName) => {
      const query = productName ? `?product=${encodeURIComponent(productName)}` : "";
      navigate(`/contact${query}#enquiry`);
    },
    [navigate]
  );
}
