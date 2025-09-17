import "./App.css";
import { useEffect } from "react";
import PocketBase from "pocketbase";
import { useParams } from "react-router-dom";

const pb = new PocketBase("http://localhost:8090");
pb.autoCancellation(false);
function App() {
  const { shortened } = useParams();
  useEffect(() => {
    // Make sure 'shortened' exists before trying to fetch
    console.log("Searching for:", shortened);
    if (!shortened) return;

    const findAndRedirect = async () => {
      console.log("Searching for:", shortened);
      try {
        const record = await pb
          .collection("links")
          .getFirstListItem(`shortened="${shortened}"`);

        // If the record and original URL exist, redirect the user
        if (record && record.original) {
          window.location.replace(record.original);
        }
      } catch (error) {
        console.error("Error fetching record:", error);
      }
    };

    findAndRedirect();
  }, [shortened]);
  return <></>;
}

export default App;
