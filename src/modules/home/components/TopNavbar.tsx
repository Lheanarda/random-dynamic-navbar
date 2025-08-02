const TopNavbar: React.FC = () => {
  return (
    <div className="sticky top-0 z-10">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md"></div>
      <div className="relative flex justify-between items-center bg-gradient-to-t from-yellow-500 to-black/20 px-6 py-4">
        <div className="text-2xl font-bold">ebay</div>
        <div className="text-lg font-bold">Things.people.love</div>
      </div>
    </div>
  );
};
export default TopNavbar;
