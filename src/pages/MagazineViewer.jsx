import { useLocation } from "react-router-dom";

const MagazineViewer = () => {
  const { state } = useLocation();
  const pages = state?.pages || [];

  return (
    <div className="bg-black min-h-screen flex flex-col items-center p-6">
      {pages.map((img, i) => (
        <img
          key={i}
          src={img}
          className="w-full max-w-4xl mb-4"
        />
      ))}
    </div>
  );
};

export default MagazineViewer;