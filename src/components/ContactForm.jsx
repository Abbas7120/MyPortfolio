"use client";
import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { Textarea } from "./ui/textarea"; // Make sure textarea component exists

export function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const first = e.target.firstname.value;
    const last = e.target.lastname.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    // --- Replace with YOUR number ---
    const phone = "919569082361"; // e.g. 918888888888 (country code + number)
    
    const whatsappMessage = `Hello, I have a query:
Name: ${first} ${last}
Email: ${email}
Message: ${message}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="shadow-input w-full max-w-md p-5 rounded-none md:rounded-2xl  bg-[linear-gradient(180deg,#111,#222)]">
      <h2 className="text-xl font-bold text-amber-50">
        Contact Us
      </h2>
      <p className="mt-2 max-w-sm text-sm text-amber-50">
        Feel free to reach out by filling this form.
      </p>

      <form className="my-8" onSubmit={handleSubmit}>
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label htmlFor="firstname" className="text-amber-50">First name</Label>
            <Input id="firstname" name="firstname" placeholder="John" type="text" className="bg-[linear-gradient(180deg,#111,#222)]" required />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="lastname" className="text-amber-50">Last name</Label>
            <Input id="lastname" name="lastname" placeholder="Doe" type="text" className="bg-[linear-gradient(180deg,#111,#222)]"required />
          </LabelInputContainer>
        </div>

        <LabelInputContainer className="mb-4">
          <Label htmlFor="email"className="text-amber-50">Email Address</Label>
          <Input id="email" name="email" placeholder="your@email.com" type="email" className="bg-[linear-gradient(180deg,#111,#222)]" required />
        </LabelInputContainer>

        <LabelInputContainer className="mb-6" >
          <Label htmlFor="message"className="text-amber-50">Your Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message..."
            className="min-h-[120px]"
            required
          />
        </LabelInputContainer>

        <button
          className="group/btn relative block h-10 w-full rounded-md bg-amber-500 font-medium text-black shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Send Message →
          <BottomGradient />
        </button>
      </form>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
