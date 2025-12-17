export const splitHtmlForDescription = (html) => {
  const result = html
    ?.split(/<\/?p>/)
    .map((item) => item?.replace(/<\/?[^>]+(>|$)/g, "")?.trim())
    .filter((item) => item?.length > 0);
  return result;
};

export const joinHtmlForDescription = (splitTextArray) => {
  if (!splitTextArray?.length) return "";

  // Wrap each item in <p> tags and join them together
  const result = splitTextArray.map((item) => `<p>${item}</p>`).join("");

  return result;
};

export const generateRandomCharacters = (noOfChars = 4) => {
  return Math.random()
    .toString(36)
    .substring(2, noOfChars + 2);
};

export const getCourseProgress = (course) => {
  const totalLectures = course?.course?.lectures?.length;
  const completedLectures = course?.lectures?.filter(
    (lecture) => lecture?.progress === 100
  ).length;

  const totalProgress =
    totalLectures > 0
      ? Number(((completedLectures / totalLectures) * 100).toFixed(2))
      : 0;

  return totalProgress || 0;
};

export const fileToDataUri = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      resolve(event?.target?.result);
    };
    reader.readAsDataURL(file);
  });

export const isPrescientOrganization = (user) => {
  return (
    ["admin", "super-admin"].includes(user?.role) &&
    user?.organization?._id?.toString() ===
      import.meta.env.VITE_PRECIENT_ORGANIZATION_ID
  );
};
// VITE_PRECIENT_ORGANIZATION_ID=674d95113d6b07721a9fc17c
export const isPrescientAsset = (organization) => {
  return (
    organization?._id?.toString() ===
    import.meta.env.VITE_PRECIENT_ORGANIZATION_ID
  );
};
