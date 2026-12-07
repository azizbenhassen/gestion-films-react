import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


export function useMessageNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message] = useState(location.state?.message ?? null);

  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  return message;
}
