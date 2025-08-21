import ContactForm from "@/components/ContactForm/ContactForm";
import Container from "@/components/Container/Container";
import ContactBgImg from "../../assets/image/contact_bg_img.svg";

const bgImage = {
  backgroundImage: `url(${ContactBgImg.src})`,
};

const Contact = () => {
  return (
    <>
      <div className="my_bg_image py-[40px] md:py-[60px] px-4 md:px-0" style={bgImage}>
        <Container>
          <div className="flex flex-col lg:flex-row justify-between gap-8">
            <div className="w-full md:w-6/12 pe-8">
              <div className="flex flex-col h-[100%] justify-center w-full gap-4 md:gap-6">
                <h2 className="text-[#FFFFFF] text-[36px] md:text-[60px] text-left leading-[60px] font-bold mb-0 md:mb-3">
                  Let&apos;s talk about
                </h2>
                <div className="md:flex overflow-hidden mb-3  relative rounded-xl">
                  <div className="bg-[#FFFFFF] relative left-[-28px] pt-3 pb-3 rounded-[12px] rounded-bl-[12px] px-2 pr-4 skew-x-[-24deg]">
                    <h2 className="bg-clip-text text-transparent bg-gradient-to-br from-[#130B50] to-[#2B19B6] pl-7 pb-1 text-[32px] md:text-[60px] leading-[40px] md:leading-[60px] font-bold skew-x-[24deg]">
                      working together
                    </h2>
                  </div>
                </div>
                <div className="md:w-[80%] md:flex">
                  <p className="text-[#ffffff] text-wrap text-[18px] md:text-[20px] leading-[24px] font-normal max-w-md mx-auto md:mx-0">
                    Need a quick question answered? Our support team is
                    available to answer any queries seven days a week.
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-6/12">
              <ContactForm type={"USER"}/>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Contact;
