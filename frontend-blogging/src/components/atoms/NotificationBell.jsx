import { IoMdNotificationsOutline } from "react-icons/io";

const NotificationBell = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group p-2 rounded-md transition-colors clickable text-gray-600 
                 hover:text-blue-600"
      aria-label="Write"
    >
      <IoMdNotificationsOutline className="text-lg" />
    </button>
  );
};

export default NotificationBell;
