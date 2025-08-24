"use client";
import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { useState } from "react";
import { Dialog } from "@radix-ui/themes";
import { redirect } from "next/navigation";

const SIGNUP_USER = gql`
  mutation SignUpUser($name: String!, $password: String!, $email: String!) {
    signUpUser(name: $name, password: $password, email: $email)
  }
`;

function SignUp() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleSignup = async () => {
    const createdUser = await gqlClient.request(SIGNUP_USER, {
      email,
      name,
      password,
    });
    console.log(createdUser);
    if (createdUser) {
      redirect("/blog");
    } else {
      alert(":/");
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <button className="px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-pink-400 text-white shadow-md hover:scale-105 transition">
          Sign Up
        </button>
      </Dialog.Trigger>

      <Dialog.Content
        className="max-w-sm p-6 rounded-2xl bg-white shadow-xl"
        style={{ fontFamily: "'Short Stack', cursive" }}
      >
        <Dialog.Title className="text-2xl font-bold text-pink-600 mb-4 text-center">
          Join Bloggy ✨
        </Dialog.Title>

        <div className="flex flex-col gap-3">
          <label className="text-pink-600 font-medium">Name</label>
          <input
            className="px-3 py-2 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Enter your full name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="text-pink-600 font-medium">Email</label>
          <input
            className="px-3 py-2 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="text-pink-600 font-medium">Password</label>
          <input
            className="px-3 py-2 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Dialog.Close>
            <button className="px-4 py-2 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition">
              Cancel
            </button>
          </Dialog.Close>
          <Dialog.Close>
            <button
              onClick={handleSignup}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-pink-400 text-white shadow-md hover:scale-105 transition"
            >
              Sign Up
            </button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export default SignUp;
