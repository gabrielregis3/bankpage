"use client";

import Image from "next/image";
import { useState } from "react";
import { IMaskInput } from "react-imask";

import uniclassCard from "../assets/uniclass-card.jpg";

export function Features() {
  const [cpf, setCpf] = useState("");

  return (
    <section className="py-16 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="space-y-6 ml-8" data-aos="fade-right">
            <h1 className="text-4xl font-bold py-7">Get to Know our Bank</h1>
            <p className="mb-6 text-gray-700">
              No annual fee credit card, free account with no time limit, personal manager at your disposal, and exclusive benefits
            </p>
          </div>

          <div className="relative">
            <div className="relative w-full rounded-3xl overflow-hidden">
              <Image
                src={uniclassCard}
                alt="Card photo"
                quality={100}
                className="object-cover mx-auto"
                priority
                 data-aos="flip-left"
              />
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm" data-aos="fade-left">
              <h2 className="text-lg text-gray-700 font-semibold mb-4">
                Your new account in just minutes
              </h2>
              <p className="text-sm text-gray-600 mb-4">Enter your ID number to get started</p>

              <IMaskInput
                mask="000.000.000-00"
                placeholder="ID"
                className="w-full border-b border-gray-300 focus:outline-none focus:border-blue-500 mb-6 p-2"
                onAccept={(value) => {
                  const onlyNumbers = value.replace(/\D/g, "");
                  setCpf(onlyNumbers);
                }}
              />

              <button
                disabled={!cpf || cpf.length < 11}
                className="w-full bg-gray-300 disabled:opacity-50 text-white font-semibold py-2 px-4 rounded-md mb-3 enabled:bg-blue-700 enabled:cursor-pointer hover:enabled:bg-blue-800 transition-colors text-center"
              >
                Open account
              </button>

              <button
                className="cursor-pointer w-full border border-blue-900 text-blue-900 font-semibold py-2 px-4 rounded-md hover:bg-blue-50"
              >
                Receive your salary with us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
