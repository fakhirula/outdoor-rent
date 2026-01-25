import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function StorePage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect ke Rental page dengan parameter untuk mode Beli
    navigate("/rental?mode=beli", { replace: true });
  }, [navigate]);

  return null;
}
