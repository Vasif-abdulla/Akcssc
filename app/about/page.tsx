import { title } from "@/components/primitives";
import Image from "next/image";

export default function AboutPage() {
  const textGradientStyle = {
    background: "-webkit-linear-gradient(50deg, #FFFFFF, #002C71, #002C71,#FFFFFF)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div className="pl-2">
      <div className="flex justify-center pt-5 pb-5">
        <h1 className={title()}>
          About <span style={textGradientStyle}>AKCSSC</span>
        </h1>
      </div>
      <div className="flex flex-wrap justify-evenly gap-8 pt-0">
        <section>
          <div className="lg:pt-16 pl-5 pr-5">
            <Image
              src="/akcssc2.jpeg"
              className="relative"
              width={500}
              height={500}
              alt="akcssc"
              style={{
                borderRadius: '30px', // Make the edges curved
                boxShadow: '6px 6px 0px 0px  #002C71', // Add a green drop shadow
              }}
            />
          </div>
        </section>

        <div className="max-w-lg pl-2 lg:pl-0">
          <section className="flex flex-row justify-start gap-4 py-1 pb-0 md:py-10 max-w-6xl">
            <div className="mb-md px-1 lg:pt-4 md:pt-1 md:pb-1 text-justify">
              <h1>
                  The <b> All Kerala Computer Society Student Convention (AKCSSC) 2025 </b> marks the <b>11th</b> edition of the flagship event of the <b>IEEE Computer Society Kerala Chapter</b>. Organized annually, the convention serves as a platform for collaboration, learning, and innovation among students and professionals across the state. This year’s edition holds special significance as it celebrates the 40th anniversary of IEEE CS Kerala Chapter, reflecting its enduring legacy and continued commitment to advancing technological excellence and community growth. The event is structured across three thematic days: <b>Resonate, Ignite,and Legacy.</b>
              </h1>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
