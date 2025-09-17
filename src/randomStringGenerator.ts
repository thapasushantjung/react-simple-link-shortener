import PocketBase from "pocketbase";
const randomStringGenerator = async (): Promise<String> => {
  {
    let r = (Math.random() + 1).toString(36).substring(7);
    while (!(await checkUnique(r))) {
      r = (Math.random() + 1).toString(36).substring(7);
    }
    return r;
  }
};

export default randomStringGenerator;

const checkUnique = async (r: string): Promise<boolean> => {
  const pb = new PocketBase("http://localhost:8090");
  const records = await pb.collection("links").getFullList();
  return !records.find((record) => record.shortened === r);
};
