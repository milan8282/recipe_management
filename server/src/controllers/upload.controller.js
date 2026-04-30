import cloudinary from "../config/cloudinary.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { successResponse } from "../utils/apiResponse.js";

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "recipe-management/recipes",
        resource_type: "image",
        transformation: [
          {
            width: 1200,
            height: 900,
            crop: "fill",
            quality: "auto",
            fetch_format: "auto",
          },
        ],
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    stream.end(fileBuffer);
  });
};

export const uploadRecipeImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("Image file is required");
  }

  const result = await uploadToCloudinary(req.file.buffer);

  return successResponse(res, 201, "Image uploaded successfully", {
    imageUrl: result.secure_url,
    publicId: result.public_id,
  });
});