import React from "react";
import { Form } from "react-router-dom";

export const PaymentForm = () => {
  return (
    <div className=" ">
      <h1 className=" text-gray-300 text-4xl font-bold flex justify-center">
        Payment Form
      </h1>
      <p className="flex justify-center text-gray-200 text-[13px]">
        Input your card information
      </p>

      <div className="flex flex justify-center items-center p-2 m-4 rounded-lg">
        <form
          className="rounded-lg border border-lime-200 bg-gray-400 md:text-lg p-10 dark:border-lime-600  dark:focus:ring-primary-500 shadow-2xl shadow-inner-lg-black"
          style={{ width: "40rem" }}
        >
          <label className="text">Cardholder</label>
          <input
            type="text"
            id="card-holder-input"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <label>Card Number</label>
          <input
            type="number"
            id="card-number-input"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <label>Expiration Date</label>
          <input
            datepicker-format="mm/yy"
            id="card-expiration-input"
            type="text"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <label>CVV</label>
          <input
            type="number"
            id="cvv-input"
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <button
            type="submit"
            className=" rounded-lg bg-cyan-900 hover:bg-primary-800 focus:ring-4  focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 m-2 p-2"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};
