import Home from "./pages/Home";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* Background Glow 1 */}
      <div className="fixed top-[-250px] left-[-250px] w-[600px] h-[600px] rounded-full bg-cyan-500/20 blur-[180px] pointer-events-none" />

      {/* Background Glow 2 */}
      <div className="fixed bottom-[-250px] right-[-250px] w-[600px] h-[600px] rounded-full bg-violet-500/20 blur-[180px] pointer-events-none" />

      {/* Background Grid */}
      <div
        className="
          fixed inset-0
          opacity-[0.04]
          pointer-events-none
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      <Home />
    </div>
  );
}

export default App;