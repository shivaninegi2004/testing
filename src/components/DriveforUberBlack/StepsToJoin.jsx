import Image from "next/image";
import Container from "../Container/Container";
import PersonWithPhone from "@/assets/UberBlackImages/PersonWithPhone.svg";
import get_verified from "@/assets/UberBlackImages/get_verified.svg";
import startDriving from "@/assets/UberBlackImages/startDriving.svg";
const steps = [
  {
    image: PersonWithPhone.src, 
    title: "Apply to Fleet Pro",
  },
  {
    image: get_verified.src, 
    title: "Get Verified",
  },
  {
    image: startDriving.src,
    title: "Start Driving",
  },
];

export default function StepsToJoin() {
  return (
    <section className="w-full bg-white md:py-[40px] py-[32px] px-[16px] md:px-0">
      <Container>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div className="space-y-5">
            <h2 className="text-[28px] md:text-[36px] font-bold leading-[40px]">
              Three steps <br /> to join Fleet Pro
            </h2>
            <p className="text-gray-600 max-w-md">
              Find out how you can own a vehicle and drive with our partner
              platforms in less than a week.
            </p>
          </div>

          <div className="md:flex flex-row justify-between items-start gap-4 md:gap-10">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="w-[160px] h-[100px] relative">
                <Image src={step.image} fill className="object-contain" />
              </div>
              <p className="text-[16px] text-orange-600 font-semibold">
                {step.title}
              </p>
            </div>
          ))}
        </div>
        </div>
      </Container>
    </section>
  );
}
