import axios from "axios";

export const getImage = async (link) => {
  const resp = await axios.get(`${link}`, {
    headers: {
      Authorization: "Basic aGFyc2g6MTIz",
    },
    responseType: "blob",
  });

  const imageUrl = URL.createObjectURL(resp.data);
  // console.log(imageUrl);
  return imageUrl;

  // console.log("thid is image i hitting", resp);
};
