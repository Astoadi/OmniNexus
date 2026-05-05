import { useParams } from "react-router-dom";
import ShopRequestManager from "../Shop/ShopRequestManager";

const MallManagementPage = () => {
  // Usually obtained from useParams() or a selected mall state
  const { mallId: currentMallId } = useParams<{ mallId: string }>();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black mb-8">ADMINISTRATION</h1>

      {/* Passing the required mallId prop to the manager */}
      <ShopRequestManager mallId={currentMallId} />
    </div>
  );
};

export default MallManagementPage;
