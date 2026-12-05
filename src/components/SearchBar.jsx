// import React from 'react'

import { useState } from "react";

import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  return (
    <div className="h-26 w-full bg-linear-to-r from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4 shadow-xl border-b border-blue-900/50">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(setQuery(text));

          setText("");
        }}
        className="flex gap-3 sm:gap-5 p-6 sm:p-10 w-full max-w-3xl"
      >
        <input
          type="text"
          required
          placeholder="Search anything....."
          onChange={(e) => {
            setText(e.target.value);
          }}
          className="text-lg font-medium p-3 sm:p-4 flex-1 min-w-0 bg-slate-900/80 text-white placeholder-gray-400 border border-blue-800/60 rounded-xl outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 shadow-inner"
          value={text}
        />

        <button className="px-5 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-green-400 to-emerald-500 hover:from-green-300 hover:to-emerald-400 font-bold text-lg text-gray-950 rounded-xl active:scale-95 hover:scale-105 cursor-pointer transition-all duration-200 shadow-lg shadow-green-500/20">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
