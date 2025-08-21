import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen grid grid-cols-2">
    <div className="col-span-1 bg-cover bg-center">
      <img className='h-[100%]' src="https://s3-alpha-sig.figma.com/img/e073/162b/3a9bb9a8dc0fb7ea450dbfbdeaad9a18?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fqyKgfqO~AYLkJqzqBjSK7OiLYE5NfUiPxs3rhbIERU-UwZ5ESQmWAejNaBYKL80FbQu3tr6jzWG4lfaPm6ZG9lrpjqZ3bi40arIqXC7yT64JrZVdpmzlUHMVx~MejK4xubdNiX2USdiZqDHv7D3EvTNCgVyyzdIBUHs5r9Uub9w~DhpMYxj18ru66UqD7mb1-gHIvVNUCc-hwKn8lA8Y6FXYLSO9ioMyHQcU0w1ZKvfTf25BWasFkKRKi0EFDp5P-WyviIkZawQxzWd7C4ahDi9P6GsgCgb4jMTTTp2jtxZM-46vj6IldCWxhsnaYF5o9NICzwdLjmIUP4jjvhVPA__" alt="mil nahi rahi bhai" />
    </div>
    <div className="col-span-1 justify-center items-center bg-gray-100 py-[60px] px-[60px]">
      {/* <form className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
        <h2 className="text-md mb-4">
          OTP sent successfully to <span className="text-purple-700">email@example.com</span>
        </h2>
        <div className="mb-4">
          <label htmlFor="otp" className="block font-medium mb-1">
            Enter OTP
          </label>
          <input
            type="text"
            id="otp"
            name="otp"
            placeholder="Enter OTP"
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="flex justify-between">
          <button type="submit" className="px-4 py-2 mb-4 bg-blue-500 text-white rounded hover:bg-blue-600">
            Verify OTP
          </button>

           <Link to="/dashboard/default">Go To Login Page</Link> 

          <button
            type="button"
            className="px-4 py-2 mb-4 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Resend OTP
          </button>
        </div>
      </form> */}

      {/* Sign Up Form */}
      <form className="max-w-md mx-auto mt-10 p-4 border rounded shadow h-[50vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            className="w-full p-2 border rounded focus:outline-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">TA and Corporate Name</label>
          <input
            type="text"
            name="TAandCorporateName"
            className="w-full p-2 border rounded focus:outline-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">TA and Corporate Address</label>
          <input
            type="text"
            name="TAandCorporateAddress"
            className="w-full p-2 border rounded focus:outline-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="w-full p-2 border rounded focus:outline-blue-500"
            placeholder="Enter phone number"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email ID</label>
          <input
            type="email"
            name="email"
            className="w-full p-2 border rounded focus:outline-blue-500"
          />
        </div>

        <button type="submit" className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600">
          Sign Up
        </button>
      </form>
    </div>
  </div>
);
};

export default page
