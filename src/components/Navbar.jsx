export default function Navbar() {
  return (
    <div className="w-full flex justify-between px-6 py-4 shadow">
      <h1 className="text-2xl font-bold text-blue-600">My Weather App</h1>

      <div className="flex items-center gap-3">
        <span className="font-semibold">Hello, User</span>
        <img
          className="w-10 h-10 rounded-full"
          src="https://i.pravatar.cc/150"
          alt="user"
        />
      </div>
    </div>
  );
}
