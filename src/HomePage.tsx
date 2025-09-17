import { useState } from "react";
import randomStringGenerator from "./randomStringGenerator";
import PocketBase from "pocketbase";

const pb = new PocketBase("http://localhost:8090");
function HomePage() {
  const [url, setUrl] = useState("");
  const [shortened, setShortened] = useState("");
  const handleUrl = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    console.log(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      original: url,
      shortened: await randomStringGenerator(),
    };
    console.log(data);
    const response = await pb.collection("links").create(data);
    console.log("Response:", response);
    setShortened(response.shortened);
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <label>Enter your full link</label>

          <input
            type="url"
            placeholder="https://example.com"
            onChange={handleUrl}
            value={url}
          />

          <button type="submit">Shorten</button>
        </form>
      </div>
      {shortened && (
        <div>
          <p>Your shortened link:</p>
          <a href={`http://localhost:5173/${shortened}`}>
            {`http://localhost:5173/${shortened}`}
          </a>
        </div>
      )}
    </>
  );
}

export default HomePage;
