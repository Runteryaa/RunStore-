import { Cloudinary } from "@cloudinary/url-gen";

const cloudinaryConfig = {
  cloudName: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME || "",
  apiKey: process.env.EXPO_PUBLIC_CLOUDINARY_API_KEY || "",
  uploadPreset: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "",
};

const cld = new Cloudinary({
  cloud: {
    cloudName: cloudinaryConfig.cloudName,
  },
  url: {
    secure: true,
  },
});

export { cld, cloudinaryConfig };
