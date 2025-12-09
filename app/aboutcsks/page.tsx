import { title } from "@/components/primitives";
import Image from "next/image";
export default function Aboutcsks() {
	const textGradientStyle = {
		background: "-webkit-linear-gradient(50deg, #FFFFFF, #002C71, #002C71,#FFFFFF)",
		WebkitBackgroundClip: "text",
		WebkitTextFillColor: "transparent",
	  };
	return (
	<div className="pl-2">
		<div className="flex justify-center pb-5 pt-5">
			<h1 className={title()}>About <span style={textGradientStyle}>IEEE Computer Society Kerala Chapter</span></h1>
		</div>
		<div className="flex flex-wrap justify-evenly gap-8 pt-0">
			<section >
					<div className="lg:pt-16 pl-5 pr-5">
						<Image src="/csks1.jpeg" className="relative" width={500} height={500} alt="akcssc"
						 style={{
							borderRadius: '30px', // Make the edges curved
							boxShadow: '6px 6px 0px 0px  #002C71', // Add a green drop shadow
						  }}
						/>
					</div>
			</section>
		

			<div className="max-w-lg pl-2 lg:pl-0 ">
			<section className="flex flex-row justify-start  gap-4 py-1 pb-0 md:py-10 max-w-6xl  ">
				<div className="mb-md px-1 lg:pt-4 md:pt-1 md:pb-1 text-justify"> 

				<h1>
						The IEEE Computer Society Kerala Chapter, founded in 1985, has grown from a small group of passionate computer science enthusiasts into the largest Computer Society Chapter in the world, with 48 active Student Branch Chapters and over 2,400 members. As it celebrates 40 years in 2025, it continues to empower and connect its community through learning, collaboration, and leadership. Major initiatives such as the All Kerala Computer Society Student Convention (AKCSSC) and the All India Computer Society Student and Young Professional Congress (AICSSYC-23) have played a key role in strengthening this ecosystem.

					<br />      
					<br />                               
				                                                                                        
	                Its consistent efforts have earned notable recognitions, including the IEEE Computer Society Outstanding Chapter Award (2018), the Early Career Professionals Engagement Award (2022), and the IEEE Kerala Section Outstanding Large Society Chapter Award (2023). These achievements reflect the dedication of the volunteers whose ideas, hard work, and teamwork have shaped the Chapter’s supportive community. As it reaches its  40-year milestone, the Chapter looks forward to creating more opportunities and inspiring members to use technology to make a positive impact.
				</h1>
				
				</div>
			</section>
					
			</div>
		</div>
	</div>
	);
}
