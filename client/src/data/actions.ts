"use server";

export const subscribeAction = async (formData: FormData) => {
  console.log("Our first server action");
  const email = formData.get("email");
  console.log(email, "Our email input from form");
};
