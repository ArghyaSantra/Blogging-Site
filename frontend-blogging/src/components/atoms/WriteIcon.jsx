import { TbWriting } from "react-icons/tb";

const WriteIcon = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group p-2 rounded-md transition-colors clickable text-gray-600 
             hover:text-blue-600 hover:bg-gray-100 flex gap-0.5"
      aria-label="Write"
    >
      <TbWriting className="text-lg" />
      <span className="text-sm font-medium">Write</span>
    </button>
  );
};

export default WriteIcon;
