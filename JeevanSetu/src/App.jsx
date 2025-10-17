import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { useNavigate } from 'react-router-dom';
import TotalDashboard from "./pages/TotalDashboard";


function App() {
  const [introActive, setIntroActive] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const navigate = useNavigate();

  // === 3D MODEL ===
  function Model() {
    const { scene } = useGLTF("/models/model.gltf");
    const ref = useRef();

    useEffect(() => {
      scene.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.metalness = 0.2;
          child.material.roughness = 0.4;
          child.material.envMapIntensity = 2.5;
          child.material.needsUpdate = true;
        }
      });
    }, [scene]);

    useFrame((_, delta) => {
      if (ref.current) ref.current.rotation.y += delta * 0.022;
    });

    return <primitive ref={ref} object={scene} scale={2.5} position={[0, -1, 0]} />;
  }

  // === HANDLE INTRO CLICK ===
  const handleIntroClick = () => {
    setFadeOut(true);
    setTimeout(() => setIntroActive(false), 2200); // remove after fade animation
  };

  return (
    <div className="relative w-full min-h-screen text-white">
      {/* === FIXED 3D BACKGROUND === */}
      <div
        className="fixed top-0 left-0 w-full h-full -z-10"
        style={{
          backgroundImage: "url('/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1.2} />
            <Environment preset="city" />
            <Model />
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate={false} />
        </Canvas>
      </div>

      {/* === FULLSCREEN BLUR OVERLAY === */}
      <div className="fixed inset-0 bg-white/10 backdrop-blur-xl -z-5"></div>

      {/* === MAIN CONTENT === */}
      <div className="relative z-10 flex flex-col items-center">
        {/* 🌿 NAVBAR */}
<nav
  className="fixed top-4 left-1/2 -translate-x-1/2 
             w-[90%] max-w-5xl 
             flex items-center justify-between px-6 py-3
             bg-white/80 backdrop-blur-md border border-white/30 
             rounded-2xl shadow-lg text-white z-50"
>
  {/* Logo */}
  <div className="flex items-center space-x-3">
    <img
      src="/logo1.png"
      alt="BloodLink Logo"
      className="h-10 w-auto object-contain"
    />
  </div>

  {/* Buttons */}
  <div className="flex space-x-4">
    <button
      onClick={() => navigate('/login')}
      className="relative px-4 py-1.5 rounded-lg text-white font-medium overflow-hidden transition-all duration-300 ease-out
                 before:absolute before:inset-0 before:bg-gradient-to-r before:from-emerald-400 before:via-green-500 before:to-teal-400
                 before:bg-[length:200%_200%] before:animate-gradientMove before:opacity-90
                 hover:before:opacity-100 hover:scale-105 hover:shadow-lg"
    >
      <span className="relative z-10">Login</span>
    </button>

    <button
      onClick={() => navigate('/register')}
      className="relative px-4 py-1.5 rounded-lg text-white font-medium overflow-hidden transition-all duration-300 ease-out
                 before:absolute before:inset-0 before:bg-gradient-to-r before:from-emerald-300 before:via-green-400 before:to-teal-500
                 before:bg-[length:200%_200%] before:animate-gradientMove before:opacity-90
                 hover:before:opacity-100 hover:scale-105 hover:shadow-lg"
    >
      <span className="relative z-10">Register</span>
    </button>
  </div>
</nav>



       
        {/* === WHY DONATE BLOOD SECTION === */}
        <section className="relative w-full flex flex-col md:flex-row items-center justify-center gap-12 px-8 py-44 pl-20 text-center md:text-left">
          {/* LEFT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="/hero.png"
              alt="Donate blood illustration"
              className="max-w-md w-[100%] object-cover"
            />
          </div>

          {/* RIGHT TEXT CONTAINER */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
            <div
              className="bg-white/65 backdrop-blur-lg border border-white/30 
                         rounded-2xl p-8 shadow-2xl max-w-lg text-center md:text-left"
            >
              <h2 className="text-5xl font-bold text-emerald-400 mb-6 drop-shadow-md">
                Why Donate Blood?
              </h2>
              <p className="text-lg leading-relaxed text-gray-900 md:text-gray-900">
                Every two seconds, someone in the world needs blood. By donating,
                you’re not just giving blood, you’re giving{" "}
                <span className="text-emerald-500 font-semibold">hope</span>,{" "}
                <span className="text-emerald-500 font-semibold">time</span>, and a{" "}
                <span className="text-emerald-500 font-semibold">second chance at life</span>.
                <br />
                <br />
                A single donation can help save{" "}
                <span className="text-emerald-500 font-semibold">up to three lives</span>.
                Regular donors ensure hospitals are always{" "}
                <span className="text-emerald-500 font-semibold">prepared for emergencies</span>,
                surgeries, and patients battling chronic illnesses.
              </p>
            </div>
          </div>
        </section>

        {/* === SECTION 2: THE IMPACT OF BLOOD DONATION === */}
        <section className="relative w-full flex flex-col md:flex-row-reverse items-center justify-center gap-12 px-8 py-24 md:pl-20 text-center md:text-left">
          {/* RIGHT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="/2.png"
              alt="Impact of blood donation"
              className="max-w-md w-[100%] object-cover rounded-xl "
            />
          </div>

          {/* LEFT TEXT CONTAINER */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
            <div
              className="bg-white/65 backdrop-blur-lg border border-white/30 
                         rounded-2xl p-8 shadow-2xl max-w-lg text-center md:text-left"
            >
              <h2 className="text-5xl font-bold text-emerald-400 mb-6 drop-shadow-md">
                The Impact of Your Donation
              </h2>
              <p className="text-lg leading-relaxed text-gray-900">
                Blood is life, your simple act of kindness can turn despair into
                relief for families waiting in hospital corridors. Each bag of blood
                donated provides plasma, platelets, and red cells that can save lives
                in trauma cases, surgeries, and childbirth complications.
                <br />
                <br />
                Your contribution creates ripples of hope in every corner of the
                healthcare system. 💖
              </p>
            </div>
          </div>
        </section>

        {/* === SECTION 3: HOW YOU CAN HELP === */}
        <section className="relative w-full flex flex-col md:flex-row items-center justify-center gap-12 px-8 py-24 md:pl-20 text-center md:text-left">
          {/* LEFT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="/3.png"
              alt="How you can help"
              className="max-w-md w-[100%] object-cover rounded"
            />
          </div>

          {/* RIGHT TEXT CONTAINER */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
            <div
              className="bg-white/65 backdrop-blur-lg border border-white/30 
                         rounded-2xl p-8 shadow-2xl max-w-lg text-center md:text-left"
            >
              <h2 className="text-5xl font-bold text-emerald-400 mb-6 drop-shadow-md">
                How You Can Help
              </h2>
              <p className="text-lg leading-relaxed text-gray-900">
                It starts with one step! register as a donor, spread awareness,
                and inspire your friends and family. Blood banks depend on
                compassionate individuals like you to maintain safe and steady
                supplies.
                <br />
                <br />
                Even if you can’t donate today, you can still help by volunteering
                at drives or connecting those in need with available donors.
              </p>
            </div>
          </div>
        </section>

        {/* === THANK YOU SECTION === */}
        <section className="w-full py-20 bg-gradient-to-br from-emerald-100 to-white text-center">
          <h2 className="text-5xl font-bold text-emerald-600 mb-4">
            Thank You 💚
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Every drop counts. Together, we’re saving lives! one donation at a time.
          </p>
          <div className="mt-8 flex justify-center">
            <span className="text-6xl animate-pulse">❤️</span>
          </div>
        </section>

      </div>

      {/* === STICKY FLOATING BUTTON WITH TOOLTIP === */}
<div className="fixed bottom-8 right-8 z-40 group">
  {/* Tooltip */}
  <div
    className="absolute bottom-12 right-15 mb-2 px-4 py-2 rounded-lg bg-white/90 text-emerald-700 font-medium shadow-lg
               opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 
               transition-all duration-500 ease-out transform origin-bottom-right whitespace-nowrap"
  >
    Emergency Blood Required?
  </div>

  {/* === STICKY FLOATING INVENTORY BUTTON (BOTTOM-LEFT) === */}
<div className="fixed bottom-8 left-8 z-40 group">
  {/* Tooltip */}
  <div
    className="absolute bottom-12 left-15 mb-2 px-4 py-2 rounded-lg bg-white/90 text-emerald-700 font-medium shadow-lg
               opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 
               transition-all duration-500 ease-out transform origin-bottom-left whitespace-nowrap"
  >
    Inventory
  </div>

  {/* Button */}
  <button
    onClick={() => navigate('/total-dashboard')} // 👈 go to inventory or dashboard page
    className="w-16 h-16 rounded-full border-4 border-white/70 
               bg-white/20 backdrop-blur-md 
               flex items-center justify-center 
               shadow-lg hover:scale-110 hover:shadow-2xl 
               transition-all duration-300 ease-out cursor-pointer"
  >
    <span className="text-3xl">🧰</span>
  </button>
</div>


  {/* Button */}
  <a
    onClick={() => navigate('/emergency-form')}
    className="w-16 h-16 rounded-full border-4 border-white/70 
               bg-white/20 backdrop-blur-md 
               flex items-center justify-center 
               shadow-lg hover:scale-110 hover:shadow-2xl 
               transition-all duration-300 ease-out cursor-pointer"
  >
    <img
      src="/emergency.jpg"
      alt="Emergency Call"
      className="w-10 h-10 object-cover rounded-full"
    />
  </a>
</div>






      {/* === INTRO OVERLAY SCREEN === */}
      {introActive && (
  <div
    onClick={handleIntroClick}
    className={`fixed inset-0 flex flex-col items-center justify-center z-50 cursor-pointer 
                bg-cover bg-center text-center transition-all duration-[1000ms] ease-in-out
                ${fadeOut ? "opacity-0" : "opacity-100"}`}
    style={{
      backgroundImage: "url('/ovbg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    {/* 🔲 Black semi-transparent layer behind the content */}
    <div className="absolute inset-0 bg-black/50"></div>

    {/* 💬 Centered logo + text */}
    <div
      className={`relative flex flex-col items-center justify-center transition-all duration-[1000ms] ease-out
                  ${fadeOut ? "scale-55 opacity-0" : "scale-100 opacity-100"}`}
    >
      <img
        src="/logo1.png"
        alt="BloodLink Logo"
        className="h-24 w-auto mb-6 object-contain drop-shadow-lg"
      />
      <p className="text-lg text-emerald-400 animate-pulse">Click to Continue</p>
    </div>
  </div>
)}
    </div>
  );
}

export default App;
