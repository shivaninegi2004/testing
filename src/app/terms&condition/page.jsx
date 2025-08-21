import React from "react";
import Container from "@/components/Container/Container";
import TC from "@/assets/image/tc.svg";


// export const metadata = {
//   title: "Terms of Use",
//   description:
//     "Discover exclusive cab booking offers on WTicabs! Enjoy discounted rides, special deals, and affordable fares for your next trip. Book now and save more on every journey.",
//   keywords:
//     "car rental offers, airport cab offers, outstation cab offers, cab offers, offers for cabs",
//   robots: "index, follow",
//   language: "English",
//   revisitAfter: "7 days",
//   author: "wticabs.com",
//   alternates: {
//     canonical: "https://www.wticabs.com/offers",
//   },
//   openGraph: {
//     locale: "en_US",
//     type: "website",
//     title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
//     description:
//       "Discover exclusive cab booking offers on WTicabs! Enjoy discounted rides, special deals, and affordable fares for your next trip. Book now and save more on every journey.",
//     url: "https://www.wticabs.com/offers",
//     siteName: "Wise Travel India Limited",
//     images: [
//       {
//         url: "", // Add the actual image URL here if available
//         alt: "Car Rental Offers",
//       },
//     ],
//   },
// };

const TermsCondition = () => {
  const bgBannerImage = {
    backgroundImage: `url(${TC.src})`,
  };

  const sections = [
    {
      title: "General:",
      id: "1",
      content: [
        {
          prefix: "A",
          text: `This website with the name of “www.wticabs.com” is operated by us- Wise Travel India Limited, a company incorporated under the Indian Companies Act of 2013 having its registered office at D21, Corporate Park, Third Floor, Sector 21, Dwarka, New Delhi. We are committed to protecting and respecting your privacy. We do collect your personal information and process your personal data in accordance with the Information Technology act 2000 and other national and state laws that relate to the processing of personal data. Please read the following carefully to understand our reviews and practices regarding your personal data.`,
        },
        {
          prefix: "B",
          text: `Downloading, accessing, or otherwise using the website indicates that you have read the privacy policy and consent to its terms. If you do not consent to the terms of this privacy policy, do not proceed to download, access, or otherwise use the website.`,
        },
        {
          prefix: "C",
          text: `By using this website, you agree to be bound by the terms and conditions contained in this document and agree that such agreement constitutes a legally binding contract between you and us.`,
        },
        {
          prefix: "D",
          text: `These terms and conditions of the privacy policy are subject to change at any time without notice. To make sure you are aware of any changes, please review this policy periodically.`,
        },
      ],
    },
    {
      title: "How We Collect the Information:",
      id: "2",
      content: [
        {
          prefix: "A",
          text: `From you directly and through this website: we may collect information through this website when you visit. The data we collect depends on the context of your interactions with our website.`,
        },
        {
          prefix: "B",
          text: `Through business interaction: we may collect information through business interactions with you or your employees directly or through our sister concern or subsidiary companies.`,
        },
      ],
    },
    {
      title: "Information we collect:",
      id: "3",
      content: [
        {
          prefix: "A",
          text: `We collect information primarily to provide better services to all our customers.`,
        },
        {
          prefix: "B",
          text: `We and/or our third-party partners and their representatives may collect personal information from you such as name, phone number, and email address. You will have the ability to access and correct the personal information provided by you anytime.`,
        },
        {
          prefix: "C",
          text: `When you visit our website, some information is automatically collected. This may include information such as type of mobile device, operating system running on your device, Internet Protocol address, unique user ID, access times, device type, and language. We also collect information about how you use our products or services.`,
        },
        {
          prefix: "D",
          text: `We automatically collect purchase or content use history, which we sometimes aggregate with similar information from other customers to create features such as best seller, top rated, etc.`,
        },
        {
          prefix: "E",
          text: `The information about your usage of the website, including crash logs and usage statistics.`,
        },
        {
          prefix: "F",
          text: `Information about the location of your device including Geo location information.`,
        },
        {
          prefix: "G",
          text: `We automatically collect information using cookies. Cookies are small data files stored on your device. Among other things, cookies help us to improve our website, marketing activities, and your experience. We use cookies to see which areas and features are popular and to count visits to our website.`,
        },
        {
          prefix: "H",
          text: `By using this website you are agreeing that we may advertise your feedback on the website and other marketing materials.`,
        },
        {
          prefix: "I",
          text: `We will retain your information as long as we require this to provide you with the goods and services and for such period as mandated by the laws concerned.`,
        },
        {
          prefix: "J",
          text: `If you opt to receive marketing correspondence from us or subscribe to our mailing list or newsletters, enter into any of our competitors, or provide us with your details at networking events, we may use your personal data for our legitimate interest in order to provide you with details about our goods, services, business updates, and events.`,
        },
      ],
    },
    {
      title: "How we use information:",
      id: "4",
      content: [
        {
          prefix: "A",
          text: `We use the information collected primarily to provide, maintain, protect and improve our current products and services.`,
        },
        {
          prefix: "B",
          text: `We use the information collected through this website as described in this policy and we may use your information to:`,
          nestedPoints: [
            {
              text: `Improve our services, website, and how we operate our businesses.`,
            },
            {
              text: `Understand and enhance your experience using our website’s products and services.`,
            },
            {
              text: `Personalize our products or services and make recommendations.`,
            },
            {
              text: `Provide and deliver the products and services, you request.`,
            },
            {
              text: `Process, manage, complete and account for transactions.`,
            },
            {
              text: `Provide customer support and respond to your requests, comments, and inquiries.`,
            },
            {
              text: `Create and manage the online accounts you manage on our website.`,
            },
            {
              text: `Send you related information including confirmations, invoices, technical notices, updates, security alerts and support and administrative messages.`,
            },
            {
              text: `Communicate with you about promotions, upcoming events and news about products and services.`,
            },
            {
              text: `We may process your personal information without your knowledge or consent where required by applicable law or regulation for the purpose of verification of identity or for prevention, detection or investigation including of cyber incidents, prosecution, and punishment of offences.`,
            },
            {
              text: `Protect, investigate and deter against fraudulent unauthorized or illegal activity.`,
            },
          ],
        },
      ],
    },
    {
      title: "Data Transfer:",
      id: "5",
      content: [
        {
          prefix: "A",
          text: `Information about our users is an important part of our business and we take due care.`,
        },
        {
          prefix: "B",
          text: `We share your data with your consent to complete any transaction or provide any product or service, which have requested or authorized by you. We also share data with our affiliates and subsidiaries and with vendors working on our behalf.`,
        },
        {
          prefix: "C",
          text: `We may employ other companies and individuals to perform functions on our behalf. The functions include fulfilling orders for products or services, providing marketing assistance, providing search results and links, processing payments, transmitting content, scoring credit risk, and providing customer service.`,
        },
        {
          prefix: "D",
          text: `These third-party service providers have access to personal information needed to perform their functions but may not use it for other purposes. Further, they must process the personal information in accordance with this privacy policy and as permitted by applicable data protection laws.`,
        },
        {
          prefix: "E",
          text: `We release accounts and other personal information when we believe it is appropriate to comply with the law, enforce or apply our conditions of use, and other agreements, and protect the rights, common property, or safety of us, our users, or others.`,
        },
      ],
    },
    {
      title: "Data Security:",
      id: "6",
      content: [
        {
          prefix: "A",
          text: `We take due care to protect customer data. Technical measures are in place to prevent unauthorized or unlawful access to data and against accidental loss or destruction of or damage to the data. The employees who are dealing with the data have been trained to protect the data from any illegal or unauthorized usage.`,
        },
        {
          prefix: "B",
          text: `We maintain physical, electronic, and procedural safeguards in connection with the collection, storage, and disclosure of personal customer information.`,
        },
        {
          prefix: "C",
          text: `We take reasonable steps to help protect your personal information in an effort to prevent loss, misuse, unauthorized disclosure, alteration, and destruction. It is your responsibility to protect your usernames and passwords to help prevent anyone from accessing or abusing your accounts and services. You should not use or reuse the same passwords that you have been or are using with other accounts as your password for our services.`,
        },
        {
          prefix: "D",
          text: `It is important for you to protect against unauthorized access to your password. You should ensure to sign off when you finish using a non-personal device.`,
        },
        {
          prefix: "E",
          text: `The information you provide to us is shared on our secure servers. We have implemented appropriate physical, technical, and organizational measures designed to secure your information against accidental loss and unauthorized access, operation, or disclosure. In addition, we limit access to personal data to only those employees, agents, contractors, and other third parties that have a legitimate business need for such access.`,
        },
        {
          prefix: "F",
          text: `Information collected from you will be stored for such period as required to complete the transaction entered into with you or for such period as mandated under the applicable laws.`,
        },
      ],
    },

    {
      title: "Sharing of personal information:",
      id: "7",
      content: [
        {
          prefix: "A",
          text: `We do not share your personal data with third parties without your prior consent other than:`,
          nestedPoints: [
            {
              text: `With third parties who work on our behalf provided such third parties adhere to the data protection principles set out in the IT Act, 2000 and other applicable legislation or enter into a written agreement with us requiring that the third party should provide at least the same level of privacy protection as is required by such principles.`,
            },
            {
              text: `To comply with laws or to respond to lawful requests and legal process.`,
            },
            {
              text: `To protect the rights and property of us, our agents and customers and others including to enforce our agreements policies and terms of use.`,
            },
            {
              text: `In an emergency including to protect the personal safety of any person and for the purpose of a business deal involving the sale or transfer of all or a part of our business or assets.`,
            },
          ],
        },
      ],
    },
    {
      title: "Children:",
      id: "8",
      content: [],
      description: `If you are under the age of 18 or have not attained the age of majority as per the jurisdiction in which you reside, you may only use our website with the consent of your parent or legal guardian. In any case, we will not be liable for any cause of action that arose due to non-compliance with this section.`,
    },
    {
      title: "Changes to this policy:",
      id: "9",
      content: [],
      description: `We may change this policy from time to time. If we make any changes to this
                  policy we will change the last updated date above. You agree that your
                  continued use of our services after such changes have been published to our
                  services will constitute your acceptance of such revised policy.`,
    },
    {
      title: "Cookies and tags:",
      id: "10",
      content: [],
      description: `We may place a text file called a &quot;cookie&quot; in the browser files of your
computer. The cookie itself does not contain Personal Information although it
will enable us to relate your use of this site to information that you have
specifically and knowingly provided. But the only personal information a
cookie can contain is information you supply yourself. A cookie can&#39;t read data
off your hard disk or read cookie files created by other sites. WTi may use
cookies to track user traffic patterns (as described above). Our advertising
system may deliver a one-time cookie to better track ad impressions and click
rates. You can refuse cookies by turning them off in your browser. If you&#39;ve set
your browser to warn you before accepting cookies, you will receive the
warning message with each cookie. You do not need to have cookies turned
on to use this site.`,
    },
    {
      title: "Cookies and tags:",
      id: "11",
      content: [
        {
          prefix: "A",
          text: `Any legal action or proceedings relating to or arising out of this Privacy Policy
shall be settled in the courts and/or tribunals in New Delhi in the State of
Delhi, India`,
        },
      ],
      description: `Any legal action or proceedings relating to or arising out of this Privacy Policy
      shall be settled in the courts and/or tribunals in New Delhi in the State of
      Delhi, India`,
    },
    {
      title: "Newsletter:",
      id: "12",
      content: [],
      description: `Following your subscription to the Newsletter your email address is used for
our advertising purposes until you cancel the newsletter again. Cancellation is
possible at any time. The following consent has been expressly granted by
you separately, or possibly in the course of an ordinary ordering process (I am
accepting to receive newsletters from this website), you may revoke your
consent at any time with future effect. If you no longer want to receive the
newsletter, than unsubscribe by clicking on the unsubscribe option given in
the email footer. if you have any concerns about our privacy or grievance with us, please contact us with the thorough description and we will try to resolve
the issue for you.`,
    },
  ];

  return (
    <div className="mx-auto bg-[#EDEDF3]">
      <div
        className="w-full h-[320px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
        style={bgBannerImage}
      >
        <Container>
          <div className="pt-[149px] pb-[79]">Terms and Conditions</div>
        </Container>
      </div>
      <div className="py-[60px] ">
        <Container>
          <div className="bg-white rounded-[12px] py-10 px-6  flex flex-col gap-10">
            {sections.map((section) => (
              <div key={section.id} className="flex flex-col gap-5">
                <h1 className="text-[24px] font-bold flex gap-4 items-center bg-[#EEEEEE] py-[14px] px-[24px]">
                  <span>{section.id}.</span>
                  <span>{section.title}</span>
                </h1>
                <div className="text-[#333333] flex flex-col gap-3">
                  {section?.description?.length > 0 ? (
                    <p className="text-justify">{section.description}</p>
                  ) : (
                    <>
                      {section.content.map((point, index) => (
                        <div key={index}>
                          <p className="flex gap-2">
                            <span>
                              {point.prefix}
                              {")"}
                            </span>
                            <span>{point.text}</span>
                          </p>
                          {/* Render nested points if they exist */}
                          {point.nestedPoints &&
                            point.nestedPoints.map(
                              (nestedPoint, nestedIndex) => (
                                <p
                                  key={nestedIndex}
                                  className="flex gap-4 pl-5"
                                >
                                  <span>{nestedIndex + 1}.</span>
                                  <span>{nestedPoint.text}</span>
                                </p>
                              )
                            )}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default TermsCondition;
