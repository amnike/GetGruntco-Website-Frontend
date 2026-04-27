import brandMark from "@assets/grunt-en-badge-horizontal_1774278389558.png";

export function NavbarPitch() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100"
      style={{ height: 64 }}
    >
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-6 sm:px-8">
        <div className="flex items-center">
          <img
            src={brandMark}
            alt="Grunt"
            className="h-7 w-auto select-none pointer-events-none"
            draggable={false}
          />
        </div>
        <div className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
          Agentic Work Orders for Industries
        </div>
      </div>
    </header>
  );
}
