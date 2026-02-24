import axios from "axios";

export async function uploadImage(signedUrl: string, file: File) {
  console.log(file);

  await axios.put(signedUrl, file, {
    headers: {
      'Content-Type': file.type,
    },
  }).catch((error) => {
    throw error;
  });
}
