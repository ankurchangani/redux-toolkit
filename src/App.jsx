import { fetchGIF, fetchPhotos, fetchVideos } from "./api/MediaApi";
import "./App.css";
function App() {
  return (
    <>
      <div className="h-screen text-white w-full bg-gray-950 ">
        <button className="bg-green-400 px-4 py-2 m-3"
          onClick={async () => {
            const data = await fetchPhotos("cat");
            console.log(data.results);
          }}
        >
          Get photos
        </button>

         <button className="bg-green-400  px-4 py-2 m-3"
          onClick={async () => {
            const data = await fetchVideos("cat");
            console.log(data.videos);
          }}
        >
          Get Videos
        </button>

         <button className="bg-green-400  px-4 py-2 m-3"
          onClick={async () => {
            const data = await fetchGIF("cat");
            console.log(data.data.results);
          }}
        >
          Get GIF
        </button>
      </div>
    </>
  );
}
export default App;
