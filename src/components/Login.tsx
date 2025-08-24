"use client";
import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { useState } from "react";
import { Dialog } from "@radix-ui/themes";
import { redirect } from "next/navigation";

const LOG_IN = gql`
  mutation SignUpUser($password: String!, $email: String!) {
    loginUser(password: $password, email: $email)
  }
`;

function Login() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = async () => {
    const loginUser = await gqlClient.request(LOG_IN, {
      password,
      email,
    });
    console.log(loginUser);
    if (loginUser) {
      redirect("/blog");
    } else {
      alert(":/");
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <button className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white shadow-md hover:scale-105 transition">
          Login
        </button>
      </Dialog.Trigger>

      <Dialog.Content
        className="max-w-sm p-6 rounded-2xl bg-white shadow-xl z-20"
        style={{ fontFamily: "'Short Stack', cursive" }}
      >
        <Dialog.Title className="text-2xl font-bold text-pink-600 mb-4 text-center">
          Welcome Back :)
        </Dialog.Title>

        <div className="flex flex-col gap-3">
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
              onClick={handleLogin}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white shadow-md hover:scale-105 transition"
            >
              Login
            </button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export default Login;
