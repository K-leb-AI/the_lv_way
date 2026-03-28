import { create } from "zustand";

const useEmail = create((set) => ({
  emailMessage: "",
  subject: "",
  setEmailMessage: (message) => set({ emailMessage: message }),
  setSubject: (subject) => set({ subject }),
}));

export default useEmail;
