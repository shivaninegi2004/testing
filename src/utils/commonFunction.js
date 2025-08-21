import { jwtDecode } from "jwt-decode";
export function formatDate(isoString) {
  const date = new Date(isoString);

  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" });
  const year = date.getFullYear();

  return `${day} ${month}, ${year}`;
}

export function capitalizeWords(str) {
  // Split the string into an array of words
  str = str?.trim()?.replace(/\s+/g, " ");
  let words = str?.split(" ");
  for (let i = 0; i < words?.length; i++) {
    // Capitalize the first letter of each word
    words[i] = words[i]?.charAt(0).toUpperCase() + words[i]?.slice(1);
  }
  // Join the words back into a string and return
  return words?.join(" ");
}
// remove --
export function removeDashWords(str) {
  // Split the string into an array of words
  str = str?.trim();
  let words = str?.split("-");
  
  // Join the words back into a string and return
  return words?.join(" ");
}
// decode token
export const decodeToken = async (token) => {
  try {
    const decoded = await jwtDecode(token);
    // console.log('decoded', decoded);
    return decoded;
  } catch (error) {
    console.error("Invalid token", error);
    return null;
  }
};
// datetime function for my booking page

export const formatDateTime = (dateStr) => {
  const date = new Date(dateStr);

  // Get the day, month, year, and time
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" }); // Short month name
  const year = date.getFullYear();
  const hours = date.getHours();
  const minutes = date.getMinutes();

  // Format time to ensure two digits for minutes
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  return `${day} ${month}, ${year}_${hours}:${formattedMinutes} hrs`;
};
// mybooking card date time diff return status and days
export function getDifferenceInDays(startTime) {
  // Get the current date (only the date part without time)
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  // Convert the start time to a Date object (only the date part without time)
  const itemStartTime = new Date(startTime);
  itemStartTime.setHours(0, 0, 0, 0);

  // Calculate the difference in milliseconds (today - item.start_time)
  const differenceInMs = currentDate - itemStartTime;

  // Convert milliseconds to days
  const differenceInDays = differenceInMs / (1000 * 60 * 60 * 24);

  // Determine the status based on the difference
  let status;
  if (differenceInDays > 0) {
    status = "past";
  } else if (differenceInDays < 0) {
    status = "future";
  } else {
    status = "Today";
  }

  // Return the result as an object
  return {
    differenceInDays: Math.abs(differenceInDays),
    status: status,
  };
}

// validateEmail
export function validateEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}
// ---------------------
const grammarElements = [
  "a",
  "an",
  "the",
  "i",
  "you",
  "he",
  "she",
  "it",
  "we",
  "they",
  "me",
  "him",
  "her",
  "us",
  "them",
  "my",
  "your",
  "his",
  "her",
  "its",
  "our",
  "their",
  "mine",
  "yours",
  "hers",
  "ours",
  "theirs",
  "this",
  "that",
  "these",
  "those",
  "who",
  "whom",
  "whose",
  "which",
  "what",
  "is",
  "am",
  "are",
  "was",
  "were",
  "be",
  "being",
  "been",
  "do",
  "does",
  "did",
  "have",
  "has",
  "had",
  "can",
  "could",
  "shall",
  "should",
  "will",
  "would",
  "may",
  "might",
  "must",
  "ought to",
  "about",
  "above",
  "across",
  "after",
  "against",
  "along",
  "among",
  "around",
  "at",
  "before",
  "behind",
  "below",
  "beneath",
  "beside",
  "between",
  "beyond",
  "but",
  "by",
  "concerning",
  "despite",
  "down",
  "during",
  "except",
  "for",
  "from",
  "in",
  "inside",
  "into",
  "like",
  "near",
  "of",
  "off",
  "on",
  "onto",
  "out",
  "outside",
  "over",
  "past",
  "regarding",
  "since",
  "through",
  "throughout",
  "to",
  "toward",
  "under",
  "underneath",
  "until",
  "up",
  "upon",
  "with",
  "within",
  "without",
];

// blog single page
export function formatSentence(sentence) {
  const words = sentence?.replace(/-/g, " ")?.split(" ");
  return words
    .map((word, index) => {
      const lowerCaseWord = word?.toLowerCase();
      if (grammarElements.includes(lowerCaseWord)) {
        return index === 0 ? capitalize(lowerCaseWord) : lowerCaseWord;
      }
      else if (lowerCaseWord=='wticabs') {
       return "WTicabs"
      }
      return capitalize(word);
    })
    .join(" ");
}

function capitalize(word) {
  return word.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
}
