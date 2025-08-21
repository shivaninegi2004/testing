import MainInternationalPage from "@/app/blogs/international/MainInternationalPage";

export const metadata = {
  title: "Blogs - International",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: `https://www.wticabs.com/blogs/international`,
  },
};

const page = () => {
  return (
    <>
      <MainInternationalPage />
    </>
  );
};
export default page;
