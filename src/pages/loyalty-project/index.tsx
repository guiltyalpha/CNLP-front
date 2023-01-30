import { Navigate, useParams } from "react-router-dom";

const LoyaltyProject = () => {
  const { id } = useParams();

  return <Navigate to={`/quest/${id}`} replace />;
};

export default LoyaltyProject;
