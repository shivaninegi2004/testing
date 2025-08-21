import Container from "../Container/Container";
import checkIcon from "@/assets/image/myTripImages/check_box.svg";

const Eligibility = () => {
  const points = [
    "Age 21+",
    "Valid commercial driving license",
    "Prior driving experience preferred",
    "Clean police record",
    "Basic communication skills",
    "Lease or drive own Uber Black-approved car",
  ];

  return (
    <section className="bg-gray-100 md:py-[40px] py-[32px] md:px-0 px-[16px]">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900">Who Can Join?</h2>
            <p className="text-lg text-gray-600 mt-2">(Eligibility Criteria)</p>
          </div>

          <div className="bg-white shadow-xl rounded-xl py-[32px] md:py-[60px] px-[32px]">
            <div className="grid md:grid-cols-2 gap-6">
              {points.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <img src={checkIcon.src} alt="check" className="w-6 h-6 mt-1" />
                  <p className="text-gray-800 text-lg font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Eligibility;

