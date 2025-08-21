import React from "react";
import Container from "@/components/Container/Container";
import TC from "@/assets/image/tc.svg";
const page = () => {
  const bgBannerImage = {
    backgroundImage: `url(${TC.src})`,
  };
  const sections = [
    {
      title: "Notice:",
      id: "1",
      sub: `<p>
      By accessing and using Wise Travel India Limited (WTi) website <a href="https://www.wticabs.com/" target="_blank">www.WTicabs.com</a> 
      or by downloading materials from WTi website or using any of the services we offer, you agree to abide by the terms and conditions 
      of use detailed below. If you do not agree to be bound by these terms and conditions of use, please refrain from using WTi website.<br><br>
  
      References to "we", "us" or "our" throughout this Website (‘the Site’) pertains to WTi which operates the Site.<br><br>
  
      We reserve the right to modify these terms and conditions from time to time without any prior notice, after which the use of our 
      website will be governed by that revised version. You are hence, recommended to check the terms and conditions on the website 
      regularly. Keep in mind that the use of WTi’s services is also subject to, and controlled by, the Agreement subscribed to by the 
      User, and the use of the website is also subject to the <a href="privacy-policy.html" target="_blank">Privacy Policy</a> notified 
      on the website.<br><br>
  
      There is no charge imposed by us for accessing the Site but you are liable to pay the cost of the communications link you used to 
      visit the Site.<br><br>
  
      Access to the Site may be suspended, restricted, or terminated at any time. We cannot guarantee that the Site will be error-free 
      and we are not to be held liable for unavailability of the same.<br><br>
  
      The content of the pages on the website are for general information and use only. It is subject to change without notice.<br><br>
  
      Neither WTi nor any third party provide any warranty or guarantee to the accuracy, timeliness, performance, completeness or 
      suitability of the information and materials found or offered on the website for any particular purpose.<br><br>
  
      WTi shall not be in any way liable for any inaccuracy, error, defect, or fault related to the information and materials found or 
      offered on the website.<br><br>
  
      The use of any information or materials on the website is entirely at User’s own risk, for which WTi shall not be liable.<br><br>
  
      It shall be User’s responsibility to ensure that any product, service or information available through the website meets the User’s 
      requirements. Unauthorized use of the website may give rise to claim for damages and/or it will be a criminal offense punishable 
      under the applicable penal law.
  </p>
  `,
    },
    {
      title: "Links to other websites:",
      id: "2",
      sub: `<p>WTi makes no representation of any other websites that you may access through WTi's website or which may be linked to WTi's website. We are not responsible for the privacy practices of other websites linked from WTi's website. Users are required to read the privacy policies or statements of other such websites they visit. Any concern regarding any external link should be directed to the website administrator of the site concerned.</p>
  `,
    },
    {
      title: "Intellectual Property",
      id: "3",
      sub: `<p>All rights related to the Site design, text, graphics, and other content, the selection and arrangements are licensed to WTi. The content of this website is protected by international copyright laws and other intellectual property rights. All company names and logos mentioned in this website are the trademarks, service-marks, or trading names of their respective owners, including us. You may not modify, copy, reproduce, republish, upload, post, transmit or distribute by any means or in any manner, any material or information on the website or downloaded from this website including but not limited to text, graphics, video, messages, code and/or software without our prior written consent, except where expressly invited to do so.
      <br /><br /> WTi respects the intellectual property of others. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us by e-mail at www.WTicabs.com.</p>
  `,
    },
    {
      title: "Advertising & Sponsorship",
      id: "4",
      sub: `<p>The Site may contain advertising and sponsorship. Advertisers and sponsors are responsible for ensuring that material submitted for inclusion in the Site complies with international and national laws. We will not be held responsible for any error or inaccuracy in advertising material.</p>
  `,
    },
    {
      title: "Confidentiality",
      id: "5",
      sub: `<p>We understand the importance of confidentiality to the successful planning, establishment, and running of your business. Therefore, we will not use, divulge or communicate to any person, except as may be required by law or any legal or regulatory authority, any confidential information concerning the business or affairs of any customer, prospective customer, or supplier of WTi, or any of our international distributors. All of us shall endeavor our best to prevent the publication or disclosure of any confidential information concerning such matters.</p>
  `,
    },
    {
      title: "Applicability of Materials",
      id: "6",
      sub: `<p>We have done our best to ensure that our website complies with international laws. However, we make no representations that the materials on our website are appropriate or available for use in all international locations. Those who visit our website from other locations do so, on their initiative and are responsible to comply with all applicable laws. If you use our website, browse it or use any material or content or services offered through our website violating any applicable law in your jurisdiction(s), you are not authorized to view or use our website and you must exit immediately.</p>
  `,
    },
    {
      title: "Access to Password-Protected Areas",
      id: "6",
      sub: `<p><strong>Access to and use of specific areas of this website requiring a password is restricted to authorized users only. These areas are regulated by a separate legal agreement between WTi and the user. Unauthorized access will be prosecuted.</strong></p> `,
    },
    {
      title: "User Information",
      id: "7",
      sub: `<p>We encourage feedback on how to improve this website. Feedback may be e-mailed to www.WTicabs.com. Any feedback hence received shall be deemed to be non-confidential and WTi has the right to use such information in any way we deem to be fit. Users, therefore, agree that any information provided to us shall not contain defamatory, offensive, threatening, obscene, harassing, infringing or otherwise unlawful material or proprietary material. We shall not be held liable for any such material and we reserve the exclusive rights to remove it from the website without liability.</p>
  `,
    },
    {
      title: "Disabling Devices",
      id: "8",
      sub: `<p>If the user wants to post any content on the website, he/she should refrain from uploading any posting or postings which contain any viruses or other contaminating or destructive devices. We strive to ensure that our website is free from any such viruses/ devices or features but we give no warranty to that effect and will accept no liability whatsoever for any loss or damage suffered by the user</p>
  `,
    },
    {
      title: "Governing Law",
      id: "9",
      sub: `<p>TThe use of this website and any dispute arising out of its use are subject to the laws of the State of Delhi in India. Any legal action or proceedings related to or arising out of this Terms and Conditions shall be settled in the courts and/or tribunals in New Delhi in the State of Delhi in India.</p>
  `,
    },
    {
      title: "Rental Refund Policy",
      id: "10",
      sub: `<p>If the booking is cancelled 4 Hrs prior to the pickup time - 100% refund will be provided. If you didn't turn up to pick-up - NO refund will be made.</p>
  `,
    },
  ];
  return (
    <div className="mx-auto bg-[#EDEDF3]">
      <div
        className="w-full h-[320px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
        style={bgBannerImage}
      >
        <Container>
          <div className="text-[#fff] mx-auto w-[720px] mt-[149px] mb-[94px]">
            <div className="flex flex-col items-center gap-5">
              <h1 className="text-[40px] font-bold  -mb-5">
                Terms of use (Terms and Conditions)
              </h1>
            </div>
          </div>
        </Container>
      </div>
      <div className="py-[60px]">
        <Container>
          <div className="bg-white rounded-[12px] py-10 px-6  flex flex-col gap-10">
            {sections.map((section) => (
              <div key={section.id} className="flex flex-col gap-5">
                <h2 className="text-[24px] font-bold flex gap-4 items-center bg-[#EEEEEE] py-[14px] px-[24px]">
                  <span>{section.id}.</span>
                  <span>{section.title}</span>
                </h2>
                <div className="text-[#333333] flex flex-col gap-3 px-5">
                  <div dangerouslySetInnerHTML={{ __html: section?.sub }}>
                    {/* {section.sub} */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default page;
