// import { subtitle, title } from "@/components/primitives";
// import Image from "next/image";

// export default function AboutAkcs() {
//   const textGradientStyle = {
//     background: "-webkit-linear-gradient(50deg, #FFFFFF, #002C71, #002C71, #FFFFFF)",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//   };

//   return (
//     <div className="md:ml-5 md:pl-10 lg:pl-2">
//       <div className="flex justify-center pt-5 pb-5">
//         <h1 className={title()}>
//           Meet our host - <span style={textGradientStyle}>Government Engineering College Wayanad (GECW)</span>
//         </h1>
//       </div>
//       <div className="flex flex-col lg:flex-row md:pl-16 justify-center gap-8 lg:py-0">
//         {/* Left Section (Text) */}
//         <section className="flex flex-col text-justify gap-4 py-1 pb-0 md:py-16 max-w-xl ">
//           <div className="mb-md px-1 lg:pt-0 md:pt-1 md:pb-1">
//             <h1>
//               The <b> IEEE Student Branch at Government Engineering College, Wayanad (GECW)</b> is a vibrant and committed community dedicated to promoting technical excellence, leadership, and innovation among students. Through a wide array of events, workshops, and competitions, the branch continually empowers learners in programming, electronics, emerging technologies, and essential professional skills, supported by interactive sessions that enhance communication and career readiness.
//               <br />
//               GEC Wayanad has a strong legacy with AKCSSC', having successfully hosted the convention in 2023. Building on that achievement, <b>IEEE SB GECW</b> proudly hosts AKCSSC' 2025, themed <b>“RESONATE • IGNITE • LEGACY”</b>, uniting students across Kerala to learn, collaborate, and envision the future of technology. With enthusiastic student participation and dedicated mentorship, IEEE SB GECW continues to inspire its members to excel in engineering and innovation.
//             </h1>
//           </div>
//         </section>
//         {/* Right Section (Image) */}
//         <div className="max-w-lg flex-row pt-10 lg:pt-16 md:pt-2 pl-5 pr-5 lg:pr-0 lg:pl-0">
//           <section className="lg:pt-10">
//             <div>
//               <Image
//                 src="/gecw.png"
//                 className="relative"
//                 width={700}
//                 height={1600}
//                 alt="akcssc"
//                 style={{
//                   borderRadius: "20px",
//                   boxShadow: "6px 6px 0px 0px #002C71",
//                 }}
//               />
//             </div>
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// }


import { subtitle, title } from "@/components/primitives";
import Image from "next/image";

export default function AboutAkcs() {
  const textGradientStyle = {
    background: "-webkit-linear-gradient(50deg, #FFFFFF, #002C71, #002C71, #FFFFFF)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div className="md:ml-5 md:pl-10 lg:pl-2">
      <div className="flex justify-center pt-5 pb-5">
        <h1 className={title()}>
          Meet our host - <span style={textGradientStyle}>Government Engineering College Wayanad (GECW)</span>
        </h1>
      </div>
      <div className="flex flex-col lg:flex-row md:pl-16 justify-center gap-8 lg:py-0">
        {/* Left Section (Text) */}
        <section className="flex flex-col text-justify gap-4 py-1 pb-0 md:py-16 max-w-xl ">
          <div className="mb-md px-1 lg:pt-0 md:pt-1 md:pb-1">
            <h1>
              The <b> IEEE Student Branch at Government Engineering College, Wayanad (GECW)</b> is a vibrant and committed community dedicated to promoting technical excellence, leadership, and innovation among students. Through a wide array of events, workshops, and competitions, the branch continually empowers learners in programming, electronics, emerging technologies, and essential professional skills, supported by interactive sessions that enhance communication and career readiness.
              <br />
              GEC Wayanad has a strong legacy with AKCSSC&apos;, having successfully hosted the convention in 2023. Building on that achievement, <b>IEEE SB GECW</b> proudly hosts AKCSSC&apos; 2025, themed <b>“RESONATE • IGNITE • LEGACY”</b>, uniting students across Kerala to learn, collaborate, and envision the future of technology. With enthusiastic student participation and dedicated mentorship, IEEE SB GECW continues to inspire its members to excel in engineering and innovation.
            </h1>
          </div>
        </section>
        {/* Right Section (Image) */}
        <div className="max-w-lg flex-row pt-10 lg:pt-16 md:pt-2 pl-5 pr-5 lg:pr-0 lg:pl-0">
          <section className="lg:pt-10">
            <div>
              <Image
                src="/gecw.png"
                className="relative"
                width={700}
                height={1600}
                alt="akcssc"
                style={{
                  borderRadius: "20px",
                  boxShadow: "6px 6px 0px 0px #002C71",
                }}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
