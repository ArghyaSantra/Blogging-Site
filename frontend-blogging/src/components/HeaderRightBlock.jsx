import { useNavigate } from "react-router-dom";
import NotificationBell from "./atoms/NotificationBell";
import WriteIcon from "./atoms/WriteIcon";
import AvatarDropdown from "./molecules/AvatarDropdown";

const HeaderRightBlock = () => {
  const navigate = useNavigate();
  return (
    <>
      <WriteIcon onClick={() => navigate(`/write`)} />
      <NotificationBell />
      <AvatarDropdown />
    </>
  );
};

export default HeaderRightBlock;
