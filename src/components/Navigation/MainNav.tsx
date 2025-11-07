import Link from "next/link";

const MainNav = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Study Tracker
            </Link>
          </div>
          <div className="flex items-center">
            <Link
              href="/sessions"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Sessions
            </Link>
            <Link
              href="/subjects"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Subjects
            </Link>
            <Link
              href="/pomodoro"
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Pomodoro
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainNav;
