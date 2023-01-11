import { Navigate, useParams } from "react-router-dom";

export const LoyaltyProject = () => {
  const { id } = useParams();

  return <Navigate to={ `/quest/${ id }` } replace />;
};