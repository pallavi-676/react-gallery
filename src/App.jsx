import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const getData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=18`
      );
      setUserData(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="min-h-screen bg-[#555786] text-white p-5">

      {/* IMAGE GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">

        {/* Skeleton Loader */}
        {loading &&
          Array(12)
            .fill()
            .map((_, i) => (
              <div
                key={i}
                className="h-44 w-full rounded-xl bg-gray-400 animate-pulse"
              ></div>
            ))}

        {/* Actual Data */}
        {!loading &&
          userData.map((elem) => (
            <div key={elem.id} className="cursor-pointer">
              <div
                onClick={() => setSelectedImage(elem)}
                className="relative group overflow-hidden rounded-xl"
              >
                <img
                  className="h-44 w-full object-cover transition-all duration-300 group-hover:scale-105"
                  src={elem.download_url}
                  alt=""
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <p className="text-sm">View</p>
                </div>
              </div>

              <h2 className="text-sm font-semibold mt-2">
                {elem.author}
              </h2>
            </div>
          ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={index === 1}
          onClick={() => setIndex(index - 1)}
          className="bg-amber-100 text-gray-800 px-4 py-2 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
        >
          Previous
        </button>

        <h4 className="font-semibold">Page {index}</h4>

        <button
          onClick={() => setIndex(index + 1)}
          className="bg-amber-100 text-gray-800 px-4 py-2 rounded text-sm active:scale-95"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-4 max-w-3xl w-full"
          >
            <img
              src={selectedImage.download_url}
              alt=""
              className="w-full max-h-[70vh] object-cover rounded"
            />
            <h2 className="text-black mt-3 font-semibold">
              {selectedImage.author}
            </h2>

            <button
              onClick={() => setSelectedImage(null)}
              className="mt-3 bg-gray-800 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;